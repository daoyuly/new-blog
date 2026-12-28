(() => {
  const toggle = document.getElementById('ws-all');
  const principles = Array.from(document.querySelectorAll('.ws-home #charter details'));
  if (!toggle || !principles.length) return;

  const allOpen = () => principles.every(item => item.open);
  function updateLabel() {
    toggle.textContent = allOpen() ? '全部收起' : '全部展开';
  }
  for (const item of principles) item.addEventListener('toggle', updateLabel);
  toggle.addEventListener('click', () => {
    const open = !allOpen();
    for (const item of principles) item.open = open;
    updateLabel();
  });
  updateLabel();
  toggle.hidden = false;
})();
