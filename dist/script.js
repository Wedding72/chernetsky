const video = document.querySelector('.hero-video');
if (video) video.addEventListener('loadeddata', () => video.classList.add('ready'));
const cursor = document.querySelector('.cursor-dot');
if (cursor && matchMedia('(pointer:fine)').matches) {
  addEventListener('pointermove', (e) => { cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`; });
  document.querySelectorAll('a').forEach((a) => a.addEventListener('mouseenter', () => cursor.classList.add('active')));
  document.querySelectorAll('a').forEach((a) => a.addEventListener('mouseleave', () => cursor.classList.remove('active')));
}
const cookieBanner = document.querySelector('#cookie-banner');
const cookieAccept = document.querySelector('#cookie-accept');
if (localStorage.getItem('chernetsky-cookie-consent') === 'accepted') cookieBanner?.classList.add('is-hidden');
cookieAccept?.addEventListener('click', () => { localStorage.setItem('chernetsky-cookie-consent', 'accepted'); cookieBanner?.classList.add('is-hidden'); });

const dialog = document.querySelector('.film-player');
const player = dialog.querySelector('video');

const previews = document.querySelectorAll('.film-cover video');
const visible = new Set();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function syncPreviews() {
  for (const clip of previews) {
    if (visible.has(clip) && !document.hidden && !dialog.open && !reducedMotion.matches) {
      clip.play().catch(() => {});
    } else {
      clip.pause();
    }
  }
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }
  syncPreviews();
});
previews.forEach(clip => observer.observe(clip));
document.addEventListener('visibilitychange', syncPreviews);
reducedMotion.addEventListener('change', syncPreviews);

document.querySelectorAll('[data-film]').forEach(button => {
  button.addEventListener('click', () => {
    video.pause();
    player.poster = button.dataset.film + '.jpg';
    player.src = button.dataset.film + '.mp4';
    dialog.showModal();
    syncPreviews();
    player.play().catch(() => {});
  });
});

dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('button')) dialog.close();
});
dialog.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
  syncPreviews();
  video.play().catch(() => {});
});

