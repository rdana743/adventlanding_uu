const topicButtons = [...document.querySelectorAll('[data-topic]')];
const next = document.querySelector('.show-wishlist');
const message = document.querySelector('.wish-message');
const result = document.querySelector('#wishlist-result');
const list = document.querySelector('#recommendations');
const newsletter = document.querySelector('.newsletter');
const newsletterInfo = document.querySelector('#newsletter-info');

const programLinks = [
  'https://britishdesign.ru/',
  'https://moscowfilmschool.ru/',
  'https://moscowmusicschool.ru/',
  'https://march.ru/',
  'https://msca.ru/',
  'https://scream.school/',
  'https://educationschool.ru/',
  'https://uteens.ru/',
  'https://u.university/courses/d/preparatory-programs/',
];

for (const button of topicButtons) {
  button.addEventListener('click', () => {
    const active = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!active));
    message.textContent = '';
  });
}

next.addEventListener('click', () => {
  const selected = topicButtons.filter(button => button.getAttribute('aria-pressed') === 'true');
  if (selected.length === 0) {
    message.textContent = 'Выберите хотя бы одно направление.';
    topicButtons[0].focus({ preventScroll: true });
    return;
  }

  list.replaceChildren();
  for (const button of selected) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.textContent = button.textContent.trim();
    link.href = programLinks[Number(button.dataset.topic) - 1];
    link.target = '_blank';
    link.rel = 'noopener';
    item.append(link);
    list.append(item);
  }
  result.showModal();
});

newsletter.addEventListener('submit', event => {
  event.preventDefault();
  newsletterInfo.showModal();
});
