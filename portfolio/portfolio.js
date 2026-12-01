// Portfolio page
document.addEventListener('DOMContentLoaded', () => {
  document.title = 'Portfolio | 최고은';

  // 귀뚜라미 리뉴얼 헤더 배너: 자동 재생 스와이퍼
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.Swiper && document.querySelector('.project-swiper')) {
    new Swiper('.project-swiper', {
      loop: true,
      speed: 600,
      autoplay: reduceMotion ? false : { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.project-swiper .swiper-pagination', clickable: true },
    });
  }
});
