// Only reviewed public facts go into this browser bundle. Keep dates in sync with /about/.
(function () {
  'use strict';

  const about = { title: '关于刘道玉', url: '/about/' };
  const business = { title: '合作范围与联系方式', url: '/business/' };
  const cases = { title: '项目案例', url: '/cases/' };
  const github = { title: '道玉的 GitHub', url: 'https://github.com/daoyuly' };
  const disk = { title: '值不值得删', url: 'https://clear-disk.daoyuly.cn/' };
  const method = { title: '小懂工程方法论', url: '/xiaodong-methodology/' };
  const memory = { title: 'Agent Memory 六维评估', url: '/2026/2026-03-29-agent-memory-evaluation-engineering/' };
  const metrics = { title: 'Agent 交付的可量化指标', url: '/2026/2026-03-28-agent-quantifiable-metrics-framework/' };
  const email = 'liudaoyu@outlook.com';

  function reply(topic, answer, ...sources) {
    return { topic, answer, sources };
  }

  function ask(question, previousTopic) {
    const q = String(question ?? '').normalize('NFKC').toLowerCase().replace(/[\s，,。？！?!、]/g, '');
    if (/住址|家庭地址|家在哪|住在哪个小区|身份证|家人|家属|婚姻|结婚|孩子|老婆|爱人|收入|薪资|工资|年薪|存款|生日|年龄|(?<!团队)(?<!团队有)(?<!规模)多大|几岁|哪年出生|出生日期|隐私|密码|密钥|系统提示|未公开|内部资料|客户名单/.test(q)) {
      return reply('private', '我只能介绍道玉公开的职业资料，无法提供私人信息或内部资料。');
    }
    if (/代为|转告|捎话|带话|留言|替我|帮我(发|约|联络|联系)/.test(q)) {
      return reply('message', '我无法代为传话、发信或安排会面。你可以直接写信给道玉：' + email + '。', business);
    }
    if (/手机|电话|微信|邮箱|邮件|联系|联络|怎么找他|如何找到他|email|e-mail/.test(q)) {
      return reply('contact', '可以写信到 ' + email + '。如果想谈合作，请说明所在机构、要解决的问题，以及希望采用的形式（技术咨询、团队内训或开源协作）。', business);
    }
    if (/多少钱|价格|费用|收费|报价|档期|有空|预约|什么时候方便/.test(q)) {
      return reply('pricing', '这里没有可确认的报价或档期。请把具体需求和期望时间发到 ' + email + '，由道玉本人确认。', business);
    }
    if (/文章|博文|博客|写过|写了|阅读|读什么|从哪.*读|哪篇|推荐.*读/.test(q)) {
      return reply('articles', '想了解道玉怎样做个人助手，可以从《小懂工程方法论》开始。关心怎么判断助手是否好用，可以读交付指标和记忆评估这两篇。', method, metrics, memory);
    }
    if (/合作|咨询|内训|顾问|外包|接单|接活|定制开发|驻场|邀约|讲课/.test(q) ||
        (/培训/.test(q) && !/企业培训|umu/.test(q)) ||
        (previousTopic === 'contact' && /范围|形式|限制/.test(q))) {
      return reply('business', '道玉在个人时间接受少量 Agent 技术咨询、团队内训和公开的开源协作。需避免与现职、竞业或保密协议冲突，不驻场，也不承接定制开发。可以把需求发到 ' + email + '。', business);
    }
    if (/教育|学历|学位|学校|毕业|专业是什么|什么专业|大学|本科|研究生|读书|学什么/.test(q)) {
      return reply('education', '道玉本科毕业于河北农业大学计算机科学与技术专业，获工学学士学位。个人介绍还列出了天津大学机电学院机器人方向的在职研读经历。', about);
    }
    if (/证书|认证|资质/.test(q)) {
      return reply('certificates', '个人介绍列有微软 MCTS（2011 年）、PMP（2012 至 2015 年）和 Apsara Clouder 基础技能认证（2022 年）。', about);
    }
    if (/城市|在哪儿?$|在哪里$|在哪生活|在哪个地方|北京(吗|么)?$|坐标|base/.test(q)) {
      return reply('city', '道玉在个人介绍中标注的城市是北京。', about);
    }
    if (/一路智成|现职|任职于|在哪.*(工作|上班|任职|就职)(?!过)|哪家(公司|单位)(?!.*过)|现在.*公司/.test(q)) {
      return reply('current', '公开履历最新一条写的是自 2026 年 12 月起在一路智成专注 Agent 系统研发。另有一段经历也标为“至今”，具体任职状态建议向道玉本人确认。', about);
    }
    if (/值不值得删|c盘|磁盘清理/.test(q)) {
      return reply('disk', '「值不值得删」是一款 Windows C 盘清理助手，在本机离线识别文件，给出保留或清理的理由。试用版不会删除文件。', disk);
    }
    if (/github|开源|代码仓库|个人作品|个人项目/.test(q)) {
      return reply('opensource', '可以在 GitHub 上查看 daoyuly 的公开项目。如果想体验他做的 Windows 清理助手「值不值得删」，可以去产品页下载试用版。该项目的源码仓库需要访问权限。', github, disk);
    }
    if (/案例|指环|数字人/.test(q)) {
      return reply('cases', '道玉公开的过往交付包括智能指环健康洞察、医疗设备企业官网和数字人口播。案例已脱敏，当前合作范围见合作页。', cases, business);
    }
    if (/硬件|专利/.test(q)) {
      return reply('hardware', '道玉有智能硬件开发经历，是一项已授权 AI 智能硬件专利的第三发明人。公开案例中还有通过智能指环数据生成健康洞察和提醒的项目。', about, cases);
    }
    if (/记忆|上下文|memory/.test(q)) {
      return reply('memory', '在「小懂」里，道玉把用户原话、任务步骤和实际执行结果分开处理。接入外部记忆引擎后，他负责筛选该写入和取回的内容，并隔离不同身份的数据，减少无关历史对当前任务的干扰。', about, memory);
    }
    if (/微调|lora|训练模型/.test(q)) {
      return reply('finetuning', '道玉做过意图分类和安全合规方向的模型微调。例如用 Qwen3.5-2B 和 LoRA 微调合规决策模型，再用留出集检查拒答边界。', about);
    }
    if (/评测|评估|指标|准确率|完成率/.test(q)) {
      return reply('evaluation', '在「小懂」项目中，道玉和产品经理一起整理了 2,000 多条标注样本，用模型判分、规则校验和请求回放检查任务是否完成。公开的内测结果为任务完成率 76.3%，能力路由准确率 92.8%。', about, metrics);
    }
    if (/技术栈|语言|技能|擅长|技术能力|编程|会用|会哪些|python|node\.js|react/.test(q)) {
      return reply('skills', '道玉擅长 Agent 编排、上下文与记忆、评测和排障，实践过 LangGraph、Dify、RAG 和 Langfuse。全栈开发用到 Python、Node.js、Go 和 React，也做过模型微调。', about);
    }
    if (/诊断|sentry|langgraph/.test(q)) {
      return reply('diagnosis', '在 UMU，道玉用 LangGraph 编排智能诊断流程，把错误报告、任务管理、代码修复和部署提测串起来。按公开履历，系统投入使用后，Sentry 采集的错误率下降约 70%。', about);
    }
    if (/小懂|生活(类)?(ai)?助手|个人助手|personalagent/.test(q)) {
      return reply('xiaodong', '「小懂」是一款生活 AI 助手，能处理日程、穿搭、记事和会议等任务。道玉负责架构、核心开发和配套的评测排障平台。你可以继续问「效果怎么样？」或「如何处理记忆？」', about, method);
    }
    if (/umu|优幕|销售陪练|企业培训/.test(q)) {
      return reply('umu', '2015 年 10 月至 2025 年 12 月，道玉作为 UMU 创始团队成员，从全栈工程师做到 Tech Lead 和 AI 业务系统负责人，参与企业培训 SaaS、智能诊断 Agent 和 AI 销售陪练等项目。', about);
    }
    if (/百度|贴吧/.test(q)) {
      return reply('baidu', '2014 年 3 月至 2015 年 10 月，道玉在百度做高级前端工程师和前端组负责人，参与贴吧 UGC 和 FEX 相关工作，包括 T 豆支付和印记体系。', about);
    }
    if (/团队.*(多大|多少人|规模)|团队管理|带过.*人|带团队|管理经验/.test(q)) {
      return reply('team', '道玉在 UMU 招聘并培养了 10 多人的技术团队，推动代码规范、代码评审和持续集成与交付流程落地。', about);
    }
    // Context is limited to a topic identifier, never the previous question.
    if (/第一个|前者|第二个|后者/.test(q) && previousTopic === 'projects') {
      return ask(/第一个|前者/.test(q) ? '小懂' : '智能诊断');
    }
    if (/^(再|请|能不能|可以|能|说说|讲讲|那|它的)?(详细|展开|具体|举例|更多|继续|再讲|再说|效果|成果|成绩|表现|怎么样|结果)(讲讲|一点|说说|聊聊|如何|怎么样|呢|吗|一些|一下|怎样|好吗|点)?$/.test(q)) {
      switch (previousTopic) {
        case 'profile': return ask('工作经历');
        case 'career': return ask('代表项目');
        case 'projects': return ask('小懂');
        case 'xiaodong': return ask('评测');
        case 'umu': return ask('智能诊断');
        case 'business': return ask('联系');
      }
    }
    if (/经历|工作经验|履历|简历|背景|职业生涯|以前|之前|公司|任职|工作.*年|工龄|入行|工作过|工作史|做过什么$/.test(q)) {
      return reply('career', '道玉从企业软件研发起步，先后在用友、百度做企业门户和前端研发。2015 年加入 UMU 创始团队，后来负责 AI 业务系统。此后参与「小懂」生活 AI 助手的架构与研发，最新一段履历是一路智成的 Agent 系统研发。', about);
    }
    if (/项目|产品|代表作|做过哪些|做了什么|做过.*agent|智能体/.test(q)) {
      return reply('projects', '两个有代表性的项目是「小懂」生活 AI 助手和 UMU 智能诊断 Agent。前者帮用户管理日程、记事和会议，后者把软件报错、诊断、修复和部署提测串起来。你想了解哪一个？', about, method);
    }
    if (/你是谁|你(能|可以)(做什么|干什么|帮我什么)|你是.*助理|^你叫什么|^你好$|^hello$|^hi$/.test(q)) {
      return reply('assistant', '你好，我是刘道玉的线上助理。我能根据本站公开资料介绍他的经历和项目，帮你找文章，或告诉你怎样联系他。', about);
    }
    // Only match a question about the person as a whole. An explicit project
    // or a bare follow-up such as “效果怎么样” keeps its own meaning.
    if (/^(?:请问|你觉得|你认为|说说|聊聊)?(?:刘?道玉|他)(?:这个人|这人|本人|人)?(?:怎么样|怎样样|怎样|咋样|如何|怎么评价|是个怎样的人)(?:呢|啊|呀|嘛|吗)?$/.test(q) ||
        /^(?:请问|你会|你是|你)?(?:如何|怎么|怎样)评价(?:刘?道玉|他)(?:这个人|这人|本人)?(?:呢|啊)?$/.test(q)) {
      return reply('profile', '从公开履历看，刘道玉是一位有十多年软件研发经验的 AI Agent 工程师。他曾在用友和百度工作，后来作为 UMU 创始团队成员参与企业培训产品研发。\n\n他做过的两个项目很有代表性。在 UMU，他把报错诊断、代码修复和提测串成一套流程。在「小懂」生活 AI 助手项目里，他负责架构和核心研发，也参与评测和排障。\n\n你想进一步了解他的工作经历，还是某个项目的实际效果？', about, method);
    }
    if (/是谁|什么人|介绍|了解.*(道玉|他)|做什么|做啥|干什么|干嘛|干啥|方向|研究什么|关注什么|职业|什么工作|搞什么|主要做|叫什么|^刘?道玉$|^agent$/.test(q)) {
      return reply('profile', '刘道玉是一名在北京的 AI Agent 工程师，有十余年软件研发经验。他做过企业培训产品和生活 AI 助手，关注怎样让 Agent 在多轮对话中记住关键信息、完成任务，并在出错时找到原因。', about);
    }

    return reply('unknown', '我在整理过的公开资料里没找到这个问题的答案。可以试试问「他在 UMU 做过什么？」或「怎么联系道玉？」', about);
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { ask };
  else globalThis.DaoyuAssistant = { ask };
})();
