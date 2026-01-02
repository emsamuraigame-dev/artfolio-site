// اسلایدر ساده برای بخش‌های کاروسل
document.addEventListener('DOMContentLoaded', () => {
  // مثلا برای دکمه‌های next/prev در کاروسل‌ها
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => {
    const prev = carousel.querySelector('.prev');
    const next = carousel.querySelector('.next');
    const items = carousel.querySelector('.carousel-items');
    let scrollAmount = 0;
    next.addEventListener('click', () => {
      scrollAmount += 300;
      items.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    });
    prev.addEventListener('click', () => {
      scrollAmount -= 300;
      items.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    });
  });
});