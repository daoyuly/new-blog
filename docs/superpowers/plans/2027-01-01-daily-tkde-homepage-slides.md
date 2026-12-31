# 每天知识蒸馏：首页列表与幻灯片对照 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 日更新稿带压缩幻灯片进入博客首页和订阅，失败时停在当前缺稿，并补上队列里尚未发布的课件。

**Architecture:** PDF 蒸馏、渲页、压缩、上传和拼文章全部在 `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine` 完成。博客仓库 `/Users/daoyu/Documents/my-github/new-blog` 继续把 TKDE 稿放在 `source/TKDE/`，由系列发布器生成 `/TKDE/{abbrlink}.html`；构建时只把 `homepage: true` 的 TKDE 稿并进首页和 RSS/Atom。图片上传到 `daoyu-blog-oss`，不进入博客仓库。

**Tech Stack:** Python 3.9+、PyMuPDF、Pillow、pytest、Hexo 7、Node `>=20.19`、阿里云 OSS、现有 `publish-blog.sh` 与 `series.js`。

## Global Constraints

- 规格：`docs/superpowers/specs/2027-01-01-daily-tkde-homepage-slides-design.md`
- 新稿路径仍是 `source/TKDE/YYYY-MM-DD-{slug}.md`，地址仍是 `/TKDE/{abbrlink}.html`
- 首页标记是 front matter 的 `homepage: true`；`description` 取蒸馏摘要，纯文本
- 页图：PyMuPDF 渲页，Pillow 存 WebP，宽 1200，质量 70；单文件超过 20MB 失败
- 页图 URL 前缀：`https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/`
- 旧稿不补图、不加首页标记、不进首页
- TKDE 稿不写入 `source/_posts/`，不把整个系列注入 `site.posts`
- 失败最多尝试 3 次；3 次仍失败则停止，不处理下一篇
- 选稿以博客是否已有 slug 为准，不因 `workflow-state.json` 的 `next_index` 跳过缺稿
- 博客构建只跑 `npm run build:verified`，不跑 `hexo generate` / `hexo deploy`
- 用户未明确要求提交时不要 `git commit` / `git push`；下列 Commit 步骤仅在用户要求提交时执行
- 不把 OSS 密钥写入仓库、文章或计划正文

## File Structure

### TKDE `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine`

- Create: `src/tkde/slides/render.py` — PDF 逐页渲成 WebP
- Create: `src/tkde/slides/__init__.py`
- Create: `src/tkde/publish/oss_upload.py` — 读环境变量上传 WebP，测试可注入假 store
- Create: `src/tkde/publish/article.py` — 来源说明 + 总述 + 幻灯片对照
- Create: `src/tkde/publish/__init__.py`
- Create: `tests/test_slide_render.py`
- Create: `tests/test_illustrated_article.py`
- Create: `tests/test_oss_upload.py`
- Create: `tests/test_workflow_resume.py`
- Modify: `pyproject.toml` — 增加 `pillow`、`alibabacloud-oss-v2`
- Modify: `scripts/run_data_workflow.py` — 缺稿优先、失败不跳号、蒸馏后配图
- Modify: `scripts/publish-blog.sh` — 新稿写入 `homepage` 与 `description`
- Modify: `scripts/run-from-data-workflow.sh` — 若存在则加载仓库 `.env`
- Modify: `tests/test_publish_target.py` — 失败不再推进序号；发布断言首页字段
- Modify: `.gitignore` — 忽略 `.env`
- Modify: `README.md` — 日更配图与首页发布说明

### Blog `/Users/daoyu/Documents/my-github/new-blog`

- Create: `lib/series-posts.js` — 从 `scripts/series.js` 抽出读稿与 abbrlink
- Create: `lib/homepage-tkde.js` — 选出 `homepage: true` 的 TKDE 稿并做成列表/订阅条目
- Create: `scripts/homepage-index.js` — 替换默认首页生成器，合并 `_posts` 与首页 TKDE 稿
- Create: `tests/homepage-tkde.test.js`
- Modify: `scripts/series.js` — 改为调用 `lib/series-posts.js`
- Modify: `scripts/feed-policy.js` — 订阅合并首页 TKDE 稿
- Modify: `lib/feed-policy.js` — 如需，让无 `raw` 的合成条目也能出摘要
- Modify: `tools/verify-feed.js` — 接受 `public/TKDE/{abbrlink}.html`
- Modify: `tests/verify-feed.test.js`
- Modify: `.cursor/skills/publish-daoyu-blog/SKILL.md` — TKDE 仅带首页标记的新稿进首页和订阅
- Modify: `package.json` — `test:feed` 纳入首页 TKDE 测试

---

### Task 1: 把 PDF 页渲成压缩 WebP

**Files:**
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/src/tkde/slides/__init__.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/src/tkde/slides/render.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_slide_render.py`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/pyproject.toml`

**Interfaces:**
- Consumes: 本地 PDF 路径
- Produces: `render_pdf_webp(pdf_path: Path, output_dir: Path, *, width: int = 1200, quality: int = 70) -> list[Path]`，按页码返回 `page-001.webp` …

- [ ] **Step 1: Write the failing test**

```python
from pathlib import Path
import fitz
from PIL import Image
from tkde.slides.render import render_pdf_webp

def _write_pdf(path: Path, pages: int = 2) -> None:
    doc = fitz.open()
    for i in range(pages):
        page = doc.new_page(width=400, height=240)
        page.insert_text((40, 80), f"Slide {i + 1}", fontsize=18)
    doc.save(str(path))
    doc.close()

def test_render_pdf_webp_pages(tmp_path: Path) -> None:
    pdf = tmp_path / "deck.pdf"
    _write_pdf(pdf, 2)
    out = tmp_path / "slides"
    files = render_pdf_webp(pdf, out)
    assert [p.name for p in files] == ["page-001.webp", "page-002.webp"]
    with Image.open(files[0]) as image:
        assert image.format == "WEBP"
        assert image.width == 1200
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd /Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine && .venv/bin/pytest tests/test_slide_render.py::test_render_pdf_webp_pages -v`

Expected: FAIL with `ModuleNotFoundError` 或 `render_pdf_webp` 未定义

- [ ] **Step 3: Write minimal implementation**

`pyproject.toml` 的 `dependencies` 增加 `"pillow>=11.0.0"`。安装：`.venv/bin/pip install -e ".[dev]"`

```python
# src/tkde/slides/render.py
from __future__ import annotations
from pathlib import Path
import fitz
from PIL import Image

MAX_BYTES = 20 * 1024 * 1024

def render_pdf_webp(pdf_path: Path, output_dir: Path, *, width: int = 1200, quality: int = 70) -> list[Path]:
    output_dir.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(str(pdf_path))
    written: list[Path] = []
    try:
        for index, page in enumerate(doc, start=1):
            zoom = width / float(page.rect.width)
            pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
            image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            dest = output_dir / f"page-{index:03d}.webp"
            image.save(dest, "WEBP", quality=quality, method=6)
            if dest.stat().st_size > MAX_BYTES:
                raise ValueError(f"{dest.name} 超过 20MB")
            written.append(dest)
    finally:
        doc.close()
    return written
```

`src/tkde/slides/__init__.py` 导出 `render_pdf_webp`。

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/pytest tests/test_slide_render.py -v`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时，于 TKDE 仓库提交：`feat: render PDF slides as compressed WebP`

---

### Task 2: 拼出来源、总述和逐页对照

**Files:**
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/src/tkde/publish/__init__.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/src/tkde/publish/article.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_illustrated_article.py`

**Interfaces:**
- Consumes: 蒸馏 dict、总述 Markdown、页图 URL 列表、课件文件名
- Produces: `build_illustrated_article(*, source_name: str, distillation: dict, summary_markdown: str, image_urls: list[str]) -> str`

- [ ] **Step 1: Write the failing test**

```python
from tkde.publish.article import build_illustrated_article

def test_build_illustrated_article_order() -> None:
    distillation = {
        "summary": "摘要一句",
        "slides": [
            {"index": 0, "title": "封面", "content": ["讲者"]},
            {"index": 1, "title": "问题", "content": ["验证很难"]},
        ],
    }
    text = build_illustrated_article(
        source_name="demo.pdf",
        distillation=distillation,
        summary_markdown="# 标题\n\n## 导语\n总述正文\n",
        image_urls=[
            "https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/2027/01/page-001.webp",
            "https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/2027/01/page-002.webp",
        ],
    )
    assert text.index("demo.pdf") < text.index("## 导语")
    assert text.index("## 导语") < text.index("## 幻灯片对照")
    assert "![第 1 页 封面](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/2027/01/page-001.webp)" in text
    assert "验证很难" in text

def test_page_count_mismatch_raises() -> None:
    try:
        build_illustrated_article(
            source_name="demo.pdf",
            distillation={"slides": [{"index": 0, "title": "封面", "content": []}]},
            summary_markdown="# 标题\n",
            image_urls=[],
        )
    except ValueError as exc:
        assert "页数" in str(exc)
    else:
        raise AssertionError("expected ValueError")
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/pytest tests/test_illustrated_article.py -v`

Expected: FAIL，模块不存在

- [ ] **Step 3: Write minimal implementation**

```python
from __future__ import annotations
from typing import Any

def build_illustrated_article(*, source_name: str, distillation: dict[str, Any], summary_markdown: str, image_urls: list[str]) -> str:
    slides = distillation.get("slides") if isinstance(distillation.get("slides"), list) else []
    if len(slides) != len(image_urls):
        raise ValueError(f"页数不一致：蒸馏 {len(slides)} 页，图片 {len(image_urls)} 张")
    lines = [f"来源课件：{source_name}", "", summary_markdown.strip(), "", "## 幻灯片对照", ""]
    for i, slide in enumerate(slides):
        title = str(slide.get("title") or f"第 {i + 1} 页")
        url = image_urls[i]
        if not str(url).startswith("https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/"):
            raise ValueError(f"第 {i + 1} 页图片地址无效")
        lines.append(f"### 第 {i + 1} 页 {title}")
        lines.append("")
        lines.append(f"![第 {i + 1} 页 {title}]({url})")
        lines.append("")
        content = slide.get("content") if isinstance(slide.get("content"), list) else []
        for item in content:
            text = str(item).strip()
            if text:
                lines.append(f"- {text}")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"
```

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/pytest tests/test_illustrated_article.py -v`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: assemble illustrated TKDE articles`

---

### Task 3: 上传页图到对象存储

**Files:**
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/src/tkde/publish/oss_upload.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_oss_upload.py`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/pyproject.toml`

**Interfaces:**
- Consumes: 本地 WebP 路径列表；环境变量 `OSS_ACCESS_KEY_ID`、`OSS_ACCESS_KEY_SECRET`、可选 `OSS_BUCKET` / `OSS_ENDPOINT` / `OSS_PUBLIC_BASE_URL`
- Produces: `upload_slide_images(paths: list[Path], *, slug: str, store=None, env=None) -> list[str]`，返回与输入顺序一致的公共读 URL；缺密钥或上传失败抛错

- [ ] **Step 1: Write the failing test**

```python
from pathlib import Path
from tkde.publish.oss_upload import upload_slide_images

class FakeStore:
    def __init__(self) -> None:
        self.objects: dict[str, bytes] = {}
    def head(self, key: str):
        return "etag" if key in self.objects else None
    def put_public(self, key: str, data: bytes, content_type: str) -> None:
        self.objects[key] = data

def test_upload_slide_images_returns_public_urls(tmp_path: Path) -> None:
    first = tmp_path / "page-001.webp"
    first.write_bytes(b"webp-bytes")
    store = FakeStore()
    urls = upload_slide_images(
        [first],
        slug="003-demo",
        store=store,
        env={
            "OSS_ACCESS_KEY_ID": "id",
            "OSS_ACCESS_KEY_SECRET": "secret",
            "OSS_PUBLIC_BASE_URL": "https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com",
        },
    )
    assert urls[0] == "https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-demo/page-001.webp"

def test_missing_credentials_fail(tmp_path: Path) -> None:
    path = tmp_path / "page-001.webp"
    path.write_bytes(b"x")
    try:
        upload_slide_images([path], slug="003-demo", env={})
    except RuntimeError as exc:
        assert "OSS" in str(exc)
    else:
        raise AssertionError("expected RuntimeError")
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/pytest tests/test_oss_upload.py -v`

Expected: FAIL，模块不存在

- [ ] **Step 3: Write minimal implementation**

`pyproject.toml` 增加 `"alibabacloud-oss-v2>=1.0.0"`，然后 `.venv/bin/pip install -e ".[dev]"`。

把 Task 3 测试里的调用改成传入 `slug="003-demo"`，并断言返回 URL 含 `/tkde/003-demo/page-001.webp`。

```python
# src/tkde/publish/oss_upload.py
from __future__ import annotations
import os
from pathlib import Path
from typing import Mapping, Protocol

MAX_BYTES = 20 * 1024 * 1024
DEFAULT_BASE = "https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com"

class ObjectStore(Protocol):
    def head(self, key: str) -> str | None: ...
    def put_public(self, key: str, data: bytes, content_type: str) -> None: ...

def upload_slide_images(paths: list[Path], *, slug: str, store: ObjectStore | None = None, env: Mapping[str, str] | None = None) -> list[str]:
    env = env or os.environ
    key_id = str(env.get("OSS_ACCESS_KEY_ID", "")).strip()
    secret = str(env.get("OSS_ACCESS_KEY_SECRET", "")).strip()
    if store is None and (not key_id or not secret):
        raise RuntimeError("未配置 OSS 密钥")
    if store is None:
        store = _live_store(env)
    base = str(env.get("OSS_PUBLIC_BASE_URL", DEFAULT_BASE)).rstrip("/")
    urls: list[str] = []
    for path in paths:
        if path.suffix.lower() != ".webp":
            raise RuntimeError(f"只上传 webp: {path.name}")
        data = path.read_bytes()
        if len(data) > MAX_BYTES:
            raise RuntimeError(f"{path.name} 超过 20MB")
        key = f"tkde/{slug}/{path.name}"
        if store.head(key) is None:
            store.put_public(key, data, "image/webp")
        urls.append(f"{base}/{key}")
    return urls
```

`_live_store` 用 `alibabacloud_oss_v2` 实现 `head` 与 `put_public`，新对象 ACL 为公共读。测试传入 `FakeStore` 时不走 `_live_store`。

- [ ] **Step 4: Run test to verify it passes**

Run: `.venv/bin/pytest tests/test_oss_upload.py -v`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: upload slide images to Aliyun OSS`

---

### Task 4: 发布脚本写入首页标记和摘要

**Files:**
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/scripts/publish-blog.sh`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_publish_target.py`

**Interfaces:**
- Consumes: 环境变量 `POST_HOMEPAGE=1`、`POST_DESCRIPTION`
- Produces: 目标 Markdown front matter 含 `homepage: true` 与 `description`

- [ ] **Step 1: Write the failing test**

在 `tests/test_publish_target.py` 增加：

```python
def test_publish_writes_homepage_front_matter(tmp_path: Path) -> None:
    article = tmp_path / "article.md"
    article.write_text("# 首页蒸馏稿\n\n正文。\n", encoding="utf-8")
    blog = tmp_path / "blog"
    posts = blog / "source" / "TKDE"
    posts.mkdir(parents=True)
    env = os.environ.copy()
    env.update({
        "BLOG_ROOT": str(blog),
        "NO_GIT": "1",
        "POST_DATE": "2027-01-01",
        "POST_TIME": "11:30:00",
        "POST_HOMEPAGE": "1",
        "POST_DESCRIPTION": "当天课件的蒸馏摘要",
    })
    subprocess.run(["bash", str(PUBLISH), str(article), "sample-home"], check=True, env=env, cwd=str(REPO))
    raw = (posts / "2027-01-01-sample-home.md").read_text(encoding="utf-8")
    meta = yaml.safe_load(raw.split("---", 2)[1])
    assert meta["homepage"] is True
    assert meta["description"] == "当天课件的蒸馏摘要"
    assert not (blog / "source" / "_posts").exists()
```

- [ ] **Step 2: Run test to verify it fails**

Run: `.venv/bin/pytest tests/test_publish_target.py::test_publish_writes_homepage_front_matter -v`

Expected: FAIL，front matter 无 `homepage`

- [ ] **Step 3: Write minimal implementation**

在 `publish-blog.sh` 生成 front matter 时：

- 若 `POST_DESCRIPTION` 非空，写入 `description: "..."`（沿用已有 `yaml_quote_double`）
- 若 `POST_HOMEPAGE=1`，写入 `homepage: true`
- 已有 front matter 的输入文件保持原样复制；日更流程应在调用发布脚本前把完整 front matter 写好。因此同时改工作流：Python 写出带 front matter 的成稿，发布脚本检测到已有 front matter 时原样复制

为让本任务测试通过，无 front matter 的旧路径也要能写入这两个字段。

- [ ] **Step 4: Run tests to verify they pass**

Run: `.venv/bin/pytest tests/test_publish_target.py -v`

Expected: PASS，且原测试 `assert not (blog / "source" / "_posts").exists()` 仍成立

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: publish TKDE posts with homepage flag`

---

### Task 5: 日更按缺稿续跑并在失败时停住

**Files:**
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/scripts/run_data_workflow.py`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/scripts/run-from-data-workflow.sh`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_publish_target.py`
- Create: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/tests/test_workflow_resume.py`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/.gitignore`
- Modify: `/Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine/README.md`

**Interfaces:**
- Consumes: Task 1 `render_pdf_webp`、Task 2 `build_illustrated_article`、Task 3 `upload_slide_images`、现有 `run_tkde_process`
- Produces: `find_next_missing_index(names, posts_dir) -> int | None`；`main()` 处理该序号；失败返回非 0 且不增加已处理进度

- [ ] **Step 1: Write the failing tests**

改写现有 `test_distill_skips_after_three_failures`：失败后 `next_index` 仍为 1，且 `main` 返回非 0。

新增：

```python
def test_find_next_missing_index_skips_published(tmp_path: Path) -> None:
    from scripts import run_data_workflow as workflow
    posts = tmp_path / "posts"
    posts.mkdir()
    (posts / "2026-12-11-001-a.md").write_text("# 已发布\n", encoding="utf-8")
    names = ["a.pdf", "b.pdf"]
    assert workflow.find_next_missing_index(names, posts) == 2
```

把 `find_next_missing_index` 做成模块级函数：对每个 `data.md` 文件名计算 `slug_for_post`，若 `find_existing_post` 为空则返回该序号。

- [ ] **Step 2: Run tests to verify they fail**

Run: `.venv/bin/pytest tests/test_publish_target.py tests/test_workflow_resume.py -v`

Expected: FAIL，旧测试仍期望跳号，或新函数不存在

- [ ] **Step 3: Write minimal implementation**

`run_data_workflow.py` 增加：

```python
def find_next_missing_index(names: list[str], posts_dir: Path, ppt_root: Path) -> Optional[int]:
    for index, filename in enumerate(names, start=1):
        material = resolve_material_path(ppt_root, filename)
        slug = slug_for_post(material, index)
        if find_existing_post(posts_dir, slug) is None:
            return index
    return None
```

`main()` 在未指定 `--index` 时用该函数选稿；全部已发布则打印完成并返回 0。蒸馏成功后：

```python
from tkde.slides.render import render_pdf_webp
from tkde.publish.oss_upload import upload_slide_images
from tkde.publish.article import build_illustrated_article

payload = json.loads(out_json.read_text(encoding="utf-8"))
slide_dir = out_dir / f"workflow-slides-{post_slug}"
images = render_pdf_webp(material, slide_dir)
urls = upload_slide_images(images, slug=post_slug)
summary = out_md.read_text(encoding="utf-8")
illustrated = build_illustrated_article(
    source_name=material.name,
    distillation=payload,
    summary_markdown=summary,
    image_urls=urls,
)
front = (
    "---\n"
    f"title: {json.dumps(payload.get('topic') or post_slug, ensure_ascii=False)}\n"
    "tags:\n  - \"技术蒸馏\"\n  - \"TKDE\"\n"
    "categories:\n  - \"技术思考\"\n"
    f"description: {json.dumps(str(payload.get('summary') or ''), ensure_ascii=False)}\n"
    "homepage: true\n"
    f"date: {time.strftime('%Y-%m-%d %H:%M:%S')}\n"
    "---\n\n"
)
out_md.write_text(front + illustrated, encoding="utf-8")
```

标题优先用总述 Markdown 第一行 `# ` 标题，与现发布脚本一致。任一步失败重试 3 次，仍失败则 `return 1`。`--no-publish` 仍生成配图文章；无 OSS 配置则失败。

`run-from-data-workflow.sh` 在启动 Python 前：若仓库根目录有 `.env`，用 `set -a; source .env; set +a` 加载。`.gitignore` 增加 `.env`。

README 补上：日更会渲页、上传 OSS、写入首页标记；crontab 需要能读到 OSS 环境变量。

- [ ] **Step 4: Run tests to verify they pass**

Run: `.venv/bin/pytest tests/test_publish_target.py tests/test_workflow_resume.py tests/test_slide_render.py tests/test_illustrated_article.py tests/test_oss_upload.py -v`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: resume TKDE daily workflow from missing posts`

---

### Task 6: 抽出系列读稿，供首页复用 abbrlink

**Files:**
- Create: `/Users/daoyu/Documents/my-github/new-blog/lib/series-posts.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/scripts/series.js`
- Create: `/Users/daoyu/Documents/my-github/new-blog/tests/homepage-tkde.test.js`

**Interfaces:**
- Consumes: 系列目录与 front matter
- Produces: `loadSeriesPosts(series, baseDir) -> posts[]`，每项含 `title`、`date`、`description`、`abbrlink`、`homepage`、`tags`、`categories`、`source`、`body`

- [ ] **Step 1: Write the failing test**

```javascript
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadSeriesPosts } = require('../lib/series-posts');

test('loadSeriesPosts reads homepage flag and stable abbrlink', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, '2027-01-01-demo.md'), `---
title: "首页蒸馏样稿"
date: 2027-01-01 11:30:00
homepage: true
description: "摘要"
tags:
  - 技术蒸馏
---
正文
`);
  const posts = loadSeriesPosts({
    key: 'TKDE', source: 'source/TKDE', defaultTag: '技术蒸馏', groupBy: 'month', order: 'date-desc'
  }, root);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].homepage, true);
  assert.equal(posts[0].description, '摘要');
  assert.match(String(posts[0].abbrlink), /^\d+$/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd /Users/daoyu/Documents/my-github/new-blog && node --test tests/homepage-tkde.test.js`

Expected: FAIL，`lib/series-posts.js` 不存在

- [ ] **Step 3: Write minimal implementation**

把 `scripts/series.js` 里的 `walkMarkdown`、`parseDate`、`claimAbbrlink`、`loadSeries` 移到 `lib/series-posts.js`。`loadSeries` 改名为 `loadSeriesPosts(series, baseDir)`。解析 front matter 时：`homepage: parsed.homepage === true`。`scripts/series.js` 改为 `require('../lib/series-posts')`，生成逻辑不变。

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/homepage-tkde.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`refactor: share TKDE series post loading`

---

### Task 7: 首页合并带标记的 TKDE 稿

**Files:**
- Create: `/Users/daoyu/Documents/my-github/new-blog/lib/homepage-tkde.js`
- Create: `/Users/daoyu/Documents/my-github/new-blog/scripts/homepage-index.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/tests/homepage-tkde.test.js`

**Interfaces:**
- Consumes: Task 6 `loadSeriesPosts`
- Produces: `homepageTkdePosts(baseDir) ->` 数组，每项含 `title`、`date`、`description`、`path`（`TKDE/{abbrlink}.html`）、`tags`、`categories`、`sticky`

- [ ] **Step 1: Write the failing test**

```javascript
const { homepageTkdePosts } = require('../lib/homepage-tkde');

test('homepageTkdePosts keeps only homepage true', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-home-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'new.md'), `---\ntitle: "新稿"\ndate: 2027-01-01 11:30:00\nhomepage: true\ndescription: "新摘要"\n---\n新\n`);
  fs.writeFileSync(path.join(dir, 'old.md'), `---\ntitle: "旧稿"\ndate: 2026-12-22 11:30:00\ndescription: "旧摘要"\n---\n旧\n`);
  const posts = homepageTkdePosts(root);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, '新稿');
  assert.match(posts[0].path, /^TKDE\/\d+\.html$/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/homepage-tkde.test.js`

Expected: FAIL，`homepageTkdePosts` 未定义

- [ ] **Step 3: Write minimal implementation**

`lib/homepage-tkde.js` 调用 `loadSeriesPosts`，过滤 `homepage === true`，`path` 设为 `TKDE/${abbrlink}.html`。

`scripts/homepage-index.js`：

- `before_generate` 时 `delete hexo.extend.generator.list().index`
- 注册新的 `index` 生成器：取出 `locals.posts.toArray()`，把 `homepageTkdePosts(hexo.base_dir)` 转成首页模板能用的对象（`tags`/`categories` 需有 `toArray`/`first`，与 `series.js` 的 `namedList` 相同）
- 按 `date` 倒序、`sticky` 优先
- 用 `hexo-pagination` 分页，`perPage` 取 `config.index_generator.per_page`（当前为 50）
- layout 仍为 `['index', 'archive']`

首页模板 `themes/yilia/layout/_partial/index-search-ul.ejs` 不改，因为它只读 `page.posts`。

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/homepage-tkde.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: merge homepage TKDE posts into index`

---

### Task 8: 订阅合并与校验 TKDE 地址

**Files:**
- Modify: `/Users/daoyu/Documents/my-github/new-blog/scripts/feed-policy.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/lib/feed-policy.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/tools/verify-feed.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/tests/verify-feed.test.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/tests/homepage-tkde.test.js`
- Modify: `/Users/daoyu/Documents/my-github/new-blog/package.json`

**Interfaces:**
- Consumes: Task 7 `homepageTkdePosts`
- Produces: 订阅条目含 TKDE 正式 URL；`verify-feed` 能打开 `public/TKDE/*.html`

- [ ] **Step 1: Write the failing test**

在 `tests/verify-feed.test.js` 增加：当入口 URL 为 `https://www.daoyuly.cn/TKDE/12345.html` 时，校验读取 `public/TKDE/12345.html`，而不是 `public/TKDE/12345.html/index.html`。

可把路径解析抽成 `feedEntryHtmlPath(publicDir, entryId)` 再测。

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/verify-feed.test.js`

Expected: FAIL，当前会去读 `.../index.html`

- [ ] **Step 3: Write minimal implementation**

`tools/verify-feed.js`：

```javascript
function feedEntryHtmlPath(publicDir, entryId) {
  const pathname = decodeURIComponent(new URL(entryId).pathname).replace(/^\//, '');
  if (pathname.endsWith('.html')) return path.join(publicDir, pathname);
  return path.join(publicDir, pathname, 'index.html');
}
```

`scripts/feed-policy.js` 生成订阅前，把 `homepageTkdePosts` 转成 `preparePosts` 能处理的对象：

- `draft: false`，`published: true`
- `date` / `updated` 为 moment 或带 `valueOf`/`toDate` 的日期
- `description` 为摘要
- `permalink` 为 `https://www.daoyuly.cn/TKDE/{abbrlink}.html`
- `raw` 至少包含 `---` 包裹的 front matter，避免 `post.raw` 解析失败
- `content` 可为空字符串

合并后按日期倒序，再应用现有 50 条上限。

`package.json` 的 `test:feed` 改为包含 `tests/homepage-tkde.test.js`。

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test:feed`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时：`feat: include homepage TKDE posts in RSS and Atom`

---

### Task 9: 更新发布说明并做一次构建核对

**Files:**
- Modify: `/Users/daoyu/Documents/my-github/new-blog/.cursor/skills/publish-daoyu-blog/SKILL.md`

**Interfaces:**
- Consumes: Task 7、Task 8 的首页与订阅行为
- Produces: 发布说明写明仅 `homepage: true` 的 TKDE 稿进入首页和订阅

- [ ] **Step 1: Update the skill text**

把「这些目录里的稿不进首页文章流」改成：`source/TKDE/` 仍不进入 `_posts`；只有 front matter 含 `homepage: true` 的 TKDE 稿进入首页「最新文章」和 RSS/Atom，地址仍是 `/TKDE/{abbrlink}.html`。不要把 TKDE 稿搬进 `source/_posts/`。

- [ ] **Step 2: Build the blog**

在博客仓库根目录运行：`npm run build:verified`

Expected: 构建成功；订阅校验通过。此时若还没有带首页标记的 TKDE 稿，首页列表应与改前一样，旧 TKDE 标题不出现在首页。

- [ ] **Step 3: Fixture check**

临时在 `source/TKDE/` 放一篇带 `homepage: true` 的样稿，再跑 `npm run build:verified`。检查：

- `public/index.html` 含该标题，链接为 `/TKDE/{abbrlink}.html`
- `public/TKDE/index.html` 含该标题
- `public/atom.xml` 与 `public/rss.xml` 含该标题和同一链接
- 任选一篇旧 TKDE 稿标题不出现在 `public/index.html`

核对后删除临时样稿，再构建一次，确认首页不再出现该样稿。不要把样稿留在仓库里。

- [ ] **Step 4: Run TKDE tests once more**

Run: `cd /Users/daoyu/Documents/my-github/Tech_Knowledge_Distillation_Engine && .venv/bin/pytest -q`

Expected: PASS

- [ ] **Step 5: Commit**

仅在用户要求提交时，分别在两个仓库提交说明文档与实现。未要求则保持工作区改动，不推送。

---

## 落地顺序

1. 先做 Task 1–5，让 TKDE 能独立产出带图文章。没有 OSS 密钥时，单元测试仍可通过；真实日更要等本机 `.env` 配好 `OSS_ACCESS_KEY_ID` 与 `OSS_ACCESS_KEY_SECRET`。
2. 再做 Task 6–8，让博客能展示这些新稿。
3. 最后做 Task 9。真实补发 003 之前，确认模型额度可用；额度不足时任务应停在 003，首页不出现占位稿。

## Self-Review

规格第 3–7 节分别对应 Task 5、Task 1–4、Task 6–8、Task 5、Task 9。没有 TBD。函数名在前后任务中保持为 `render_pdf_webp`、`build_illustrated_article`、`upload_slide_images`、`loadSeriesPosts`、`homepageTkdePosts`。
