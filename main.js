const counterId = 53628034;
const topicButtons = [...document.querySelectorAll('[data-topic]')];
const newsletter = document.querySelector('.newsletter');
const email = newsletter.querySelector('input[type="email"]');
const newsletterInfo = document.querySelector('#newsletter-info');

function track(event, params = {}) {
  window.ym?.(counterId, 'reachGoal', `advent_${event}`, params);
}

for (const button of topicButtons) {
  button.addEventListener('click', () => {
    const selected = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(selected));
    track('wishlist_topic', { topic: button.dataset.topic, action: selected ? 'select' : 'deselect' });
  });
}

function trackLink(event) {
  if (event.type === 'auxclick' && event.button !== 1) return;
  const link = event.target.closest('a[data-goal]');
  if (!link || event.defaultPrevented) return;

  const { goal, ...params } = link.dataset;
  if (goal === 'wishlist_next') {
    const selected = topicButtons.filter(button => button.getAttribute('aria-pressed') === 'true');
    params.topic_count = selected.length;
    params.topics = selected.map(button => button.dataset.topic).join(',') || 'none';
  }
  track(goal, params);
}

document.addEventListener('click', trackLink);
document.addEventListener('auxclick', trackLink);
email.addEventListener('focus', () => track('newsletter_start'), { once: true });
email.addEventListener('invalid', () => {
  track('newsletter_invalid', { reason: email.validity.valueMissing ? 'empty' : 'invalid_format' });
});

newsletter.addEventListener('submit', event => {
  event.preventDefault();
  newsletterInfo.showModal();
  track('newsletter_continue');
});

newsletterInfo.addEventListener('close', () => track('newsletter_close'));

if ('IntersectionObserver' in window) {
  const sectionViews = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.01) continue;
      track('section_view', { section: entry.target.dataset.section });
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0.01 });

  document.querySelectorAll('section[data-section], footer[data-section]').forEach(section => sectionViews.observe(section));
}

const scrollThresholds = [25, 50, 75, 100];
let nextThreshold = 0;

function trackScrollDepth() {
  const page = document.documentElement;
  const scrollable = page.scrollHeight - page.clientHeight;
  if (scrollable <= 0) return;

  const depth = (window.scrollY + 1) / scrollable * 100;
  while (scrollThresholds[nextThreshold] <= depth) {
    track('scroll_depth', { percent: scrollThresholds[nextThreshold++] });
  }
  if (nextThreshold === scrollThresholds.length) {
    window.removeEventListener('scroll', trackScrollDepth);
  }
}

window.addEventListener('scroll', trackScrollDepth, { passive: true });
