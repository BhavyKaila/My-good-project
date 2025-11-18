export function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const sections = {
    clock: document.querySelector('.clock'),
    weather: document.querySelector('.weather'),
    todo: document.querySelector('#containerForTodo')
  };

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;

      // Remove active from all
      tabBtns.forEach(b => b.classList.remove('active'));
      Object.values(sections).forEach(s => s.classList.remove('active'));

      // Add active to clicked
      btn.classList.add('active');
      if (sections[tab]) sections[tab].classList.add('active');
    });
  });
}
