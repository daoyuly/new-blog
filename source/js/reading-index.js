(() => {
  const index = document.querySelector('.reading-index');
  if (!index) return;
  const summary = index.querySelector('summary');
  const label = summary.querySelector('span');
  const sections = Array.from(index.querySelectorAll('a[href^="#"]'), link => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  })).filter(item => item.heading);

  let active;
  let frame;
  function update() {
    frame = null;
    const line = index.getBoundingClientRect().bottom + 24;
    const current = sections.findLast(item => item.heading.getBoundingClientRect().top <= line);
    if (active === current) return;
    active?.link.removeAttribute('aria-current');
    active = current;
    active?.link.setAttribute('aria-current', 'location');
    label.textContent = active?.heading.textContent || '';
  }

  function schedule(event) {
    if (frame || (event.type === 'scroll' && index.contains(event.target))) return;
    frame = requestAnimationFrame(update);
  }

  // The theme scrolls #container on desktop and the document on small screens.
  document.addEventListener('scroll', schedule, { capture: true, passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  index.addEventListener('toggle', () => {
    if (!index.open) return;
    const menu = index.querySelector('nav');
    menu.scrollTop = active ? active.link.offsetTop - menu.clientHeight / 2 : 0;
  });
  document.addEventListener('click', event => {
    if (!index.contains(event.target) || event.target.closest('a')) index.open = false;
  });
  index.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      index.open = false;
      summary.focus();
    }
  });
  update();
})();
