const container = document.querySelector('.carousel-container');
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let currentIndex = 0;
let slideInterval;

function showSlide(index) {
  slides[currentIndex].classList.remove('active');
  currentIndex = (index + slides.length) % slides.length;
  slides[currentIndex].classList.add('active');
}

function startAutoSlide() {
  slideInterval = setInterval(() => {
    showSlide(currentIndex + 1);
  }, 3000);
}

function stopAutoSlide() {
  clearInterval(slideInterval);
}
nextBtn.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

container.addEventListener('mouseenter', stopAutoSlide);
container.addEventListener('mouseleave', startAutoSlide);
startAutoSlide();
