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
const serviceWrap = document.querySelector('.service-list-wrap');
const servicePreviewVideo = document.querySelector('.service-preview-video');
document.querySelectorAll('.service-list > div[data-service]').forEach((row) => {
  row.addEventListener('mouseenter', () => { serviceWrap?.setAttribute('data-active', row.dataset.service); servicePreviewVideo?.play().catch(() => {}); });
  row.addEventListener('mouseleave', () => serviceWrap?.removeAttribute('data-active'));
});
