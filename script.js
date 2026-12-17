const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('[data-category]');
const projectCount = document.querySelector('#project-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visible = 0;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    projectCards.forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) visible += 1;
    });
    projectCount.textContent = `Showing ${visible} more ${visible === 1 ? 'project' : 'projects'}`;
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
