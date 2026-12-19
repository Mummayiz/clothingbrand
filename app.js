const bagButton = document.querySelector('.bag-button');
const bagCount = document.querySelector('.bag-count');
const toast = document.querySelector('.toast');
let items = 0;
let toastTimer;

// Keep external catalog imagery graceful if a remote image disappears.
document.querySelectorAll('img').forEach((image) => {
  image.addEventListener('error', () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = 'true';
    image.src = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80';
  });
});

function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.quick-add').forEach((button) => {
  button.addEventListener('click', () => {
    items += 1;
    bagCount.textContent = items;
    bagButton.setAttribute('aria-label', `Shopping bag, ${items} item${items === 1 ? '' : 's'}`);
    announce(`${button.dataset.name} added to your bag`);
  });
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.classList.toggle('open', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  mobileMenu.classList.remove('open');
}));

document.querySelector('.signup-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email');
  document.querySelector('.signup-message').textContent = `You're on the list. See you in your inbox.`;
  email.value = '';
});

document.querySelector('.search-toggle').addEventListener('click', () => {
  const term = window.prompt("Search Shahan's Emporium");
  if (term?.trim()) {
    const matches = [...document.querySelectorAll('.product-card')].filter((card) => card.textContent.toLowerCase().includes(term.trim().toLowerCase()));
    document.querySelectorAll('.product-card').forEach((card) => { card.hidden = !matches.includes(card); });
    document.querySelector('.filter.active')?.classList.remove('active');
    announce(matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'} for “${term.trim()}”` : `No pieces found for “${term.trim()}”`);
    document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
  }
});

// Scroll reveals are opt-in so content remains visible if motion is unavailable.
const revealTargets = document.querySelectorAll(
  '.intro > *, .category-card, .section-heading, .filters, .product-card, .campaign-copy > *, .reviews-section > *, .newsletter > *'
);
revealTargets.forEach((element, index) => {
  element.classList.add('motion-reveal');
  if (element.classList.contains('product-card')) {
    element.style.setProperty('--reveal-delay', `${(index % 6) * 75}ms`);
  }
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

const campaigns = [
  { image: 'photo-1610030469983-98e550d6193c', alt: 'A colorful South Asian festive fashion look', eyebrow: 'THE CELEBRATION EDIT', title: 'MADE FOR<br>YOUR<br><i>MOMENTS.</i>', stamp: 'FESTIVE<br>EDIT' },
  { image: 'photo-1617627143750-d86bc21e42bb', alt: 'An elegant occasionwear look', eyebrow: 'OCCASIONWEAR, REIMAGINED', title: 'DRESS UP.<br>SHOW UP.<br><i>SHINE ON.</i>', stamp: 'YOUR<br>SPOTLIGHT' },
  { image: 'photo-1583391733956-6c78276477e6', alt: 'A beautifully coordinated contemporary outfit', eyebrow: 'THE EVERYDAY EDIT', title: 'A LITTLE<br>MORE YOU,<br><i>EVERY DAY.</i>', stamp: 'EASY<br>ELEGANCE' }
];
const heroImage = document.querySelector('.hero-image');
const heroEyebrow = document.querySelector('.hero-content .eyebrow');
const heroTitle = document.querySelector('.hero-content h1');
const heroStamp = document.querySelector('.hero-stamp b');
const heroCount = document.querySelector('.hero-foot span:last-child');
const dots = [...document.querySelectorAll('.carousel-dot')];
let campaignIndex = 0;
function showCampaign(index) {
  campaignIndex = (index + campaigns.length) % campaigns.length;
  const campaign = campaigns[campaignIndex];
  heroImage.src = `https://images.unsplash.com/${campaign.image}?auto=format&fit=crop&w=2200&q=85`;
  heroImage.alt = campaign.alt;
  heroEyebrow.innerHTML = `<span class="live-dot"></span> ${campaign.eyebrow}`;
  heroTitle.innerHTML = campaign.title;
  heroStamp.innerHTML = campaign.stamp;
  heroCount.textContent = `0${campaignIndex + 1} / 03`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === campaignIndex));
  heroImage.classList.remove('slide-arrive');
  requestAnimationFrame(() => heroImage.classList.add('slide-arrive'));
}
document.querySelector('.carousel-prev').addEventListener('click', () => showCampaign(campaignIndex - 1));
document.querySelector('.carousel-next').addEventListener('click', () => showCampaign(campaignIndex + 1));
dots.forEach((dot, index) => dot.addEventListener('click', () => showCampaign(index)));
let carouselTimer = setInterval(() => showCampaign(campaignIndex + 1), 6500);
document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(carouselTimer));
document.querySelector('.hero').addEventListener('mouseleave', () => { carouselTimer = setInterval(() => showCampaign(campaignIndex + 1), 6500); });

const reviews = [
  { quote: 'Every detail felt special — the fabric, the finishing, and the way it made me feel. I already have my next order picked out!', name: 'Ayesha K.', place: 'Karachi' },
  { quote: 'The colors were even more beautiful in person. I wore my outfit to a family celebration and got compliments all evening.', name: 'Mariam S.', place: 'Lahore' },
  { quote: 'Such a lovely experience from browsing to unboxing. The outfit felt thoughtfully selected just for an occasion like mine.', name: 'Zara R.', place: 'Islamabad' }
];
let reviewIndex = 0;
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  document.querySelector('.review-quote blockquote').textContent = review.quote;
  document.querySelector('.review-person b').textContent = review.name;
  document.querySelector('.review-avatar').textContent = review.name[0];
  document.querySelector('.review-person small').textContent = `Verified customer · ${review.place}`;
  document.querySelector('.review-count').innerHTML = `0${reviewIndex + 1} <i>/</i> 03`;
}
document.querySelector('.review-prev').addEventListener('click', () => showReview(reviewIndex - 1));
document.querySelector('.review-next').addEventListener('click', () => showReview(reviewIndex + 1));

const railWindow = document.querySelector('.rail-window');
const railTrack = document.querySelector('.rail-track');
const railCards = [...railTrack.children];
const railCount = railCards.length;
const railProgress = document.querySelector('.rail-progress-bar');
railCards.forEach((card) => {
  const clone = card.cloneNode(true);
  clone.classList.add('rail-clone');
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('a').forEach((link) => link.setAttribute('tabindex', '-1'));
  railTrack.append(clone);
});
let railCycleWidth = 0;
let railOffset = 0;
let railSpeed = 140;
let railPaused = false;
let railDragging = false;
let railTouchX = 0;
let railTouchOffset = 0;
let previousFrame = performance.now();
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) railSpeed = 48;

function measureRail() {
  railCycleWidth = railTrack.children[railCount].offsetLeft - railTrack.children[0].offsetLeft;
  if (railCycleWidth > 0) railOffset %= railCycleWidth;
}
function renderRail(now) {
  const elapsed = Math.min(now - previousFrame, 40) / 1000;
  previousFrame = now;
  if (!railPaused && !railDragging && !document.hidden && railCycleWidth > 0) {
    railOffset += railSpeed * elapsed;
    railOffset = (railOffset % railCycleWidth + railCycleWidth) % railCycleWidth;
  }
  railTrack.style.transform = `translate3d(${-railOffset}px,0,0)`;
  railProgress.style.transform = `scaleX(${railCycleWidth ? railOffset / railCycleWidth : 0})`;
  requestAnimationFrame(renderRail);
}

document.querySelector('.rail-next').addEventListener('click', () => { railSpeed = Math.abs(railSpeed); });
document.querySelector('.rail-prev').addEventListener('click', () => { railSpeed = -Math.abs(railSpeed); });
const railPauseButton = document.querySelector('.rail-pause');
railPauseButton.addEventListener('click', () => {
  railPaused = !railPaused;
  railPauseButton.setAttribute('aria-pressed', String(railPaused));
  railPauseButton.setAttribute('aria-label', railPaused ? 'Play carousel' : 'Pause carousel');
  railPauseButton.textContent = railPaused ? '▶' : 'Ⅱ';
});
railWindow.addEventListener('touchstart', (event) => {
  railDragging = true;
  railTouchX = event.changedTouches[0].screenX;
  railTouchOffset = railOffset;
}, { passive: true });
railWindow.addEventListener('touchmove', (event) => {
  if (!railDragging) return;
  const distance = railTouchX - event.changedTouches[0].screenX;
  railOffset = (railTouchOffset + distance + railCycleWidth) % railCycleWidth;
}, { passive: true });
railWindow.addEventListener('touchend', () => { railDragging = false; }, { passive: true });
window.addEventListener('resize', measureRail);
requestAnimationFrame(() => {
  measureRail();
  requestAnimationFrame(renderRail);
});
