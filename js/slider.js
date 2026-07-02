document.addEventListener('DOMContentLoaded', () => {
  // Testimonials slider
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.tm-dot');
  const prevBtn = document.getElementById('tmPrev');
  const nextBtn = document.getElementById('tmNext');
  let currentSlide = 0;
  const totalSlides = dots.length;

  const goToSlide = (index) => {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goToSlide(i));
    });

    // Auto-slide
    let autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);

    const slider = document.getElementById('testimonialSlider');
    slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    slider.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
    });
  }
});
