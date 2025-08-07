// accreditation

let currentSlide = 0;
const slides = document.querySelectorAll(".accreditation-card");
const totalSlide = slides.length;
const Slider = document.querySelector(".accreditations-slider");
const paginationButtons = document.querySelectorAll(".slider-btns");


function showSlide(slideIndex) {
  // Ensure slide index is within bounds
  currentSlide = (slideIndex + totalSlide) % totalSlide;
  const offset = -currentSlide * 100; // Slide offset in percentage
  Slider.style.transform = `translateX(${offset}%)`;

  // Update active class on pagination buttons
  paginationButtons.forEach((btn, index) => {
    if (index === currentSlide) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function autoSlide() {
  showSlide(currentSlide + 1); // Move to the next slide
}

// Initialize auto sliding every 5 seconds
setInterval(autoSlide, 5000);

// Start with the first slide
showSlide(0);











