/* Apple TV+ Slideshow Carousel Script */

document.addEventListener("DOMContentLoaded", () => {
  initTVCarousel();
});

function initTVCarousel() {
  const track = document.getElementById("carousel-track");
  const slides = Array.from(document.querySelectorAll(".carousel-slide"));
  const indicatorsContainer = document.getElementById("carousel-indicators");
  const playPauseBtn = document.getElementById("carousel-play-pause");

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let isPlaying = true;
  let autoplayTimer = null;
  const autoplayDelay = 4000; // 4 seconds

  // Initialize Indicators
  indicatorsContainer.innerHTML = "";
  slides.forEach((_, index) => {
    const indicator = document.createElement("div");
    indicator.classList.add("indicator");
    if (index === 0) indicator.classList.add("active");
    indicator.addEventListener("click", () => {
      goToSlide(index);
      if (isPlaying) {
        resetAutoplay();
      }
    });
    indicatorsContainer.appendChild(indicator);
  });

  const indicators = Array.from(document.querySelectorAll(".indicator"));

  // Center the slides on load
  function updateCarousel() {
    // Current window metrics
    const viewportWidth = track.parentElement.clientWidth;
    const slideWidth = slides[0].clientWidth;
    const slideMargin = 10; // margin left and right is 10px each, so 20px space
    const baseOffset = (viewportWidth - slideWidth) / 2;

    // Calculate translate values
    const translateValue = baseOffset - currentIndex * (slideWidth + slideMargin * 2);
    track.style.transform = `translateX(${translateValue}px)`;

    // Update active slide styles
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add("active");
      } else {
        slide.classList.remove("active");
      }
    });

    // Update indicators
    indicators.forEach((indicator, idx) => {
      if (idx === currentIndex) {
        indicator.classList.add("active");
      } else {
        indicator.classList.remove("active");
      }
    });
  }

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    updateCarousel();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, autoplayDelay);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Toggle Play / Pause controls
  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        playPauseBtn.innerHTML = `
          <svg viewBox="0 0 18 18">
            <path d="M6 16h2V2H6v14zm4-14v14h2V2h-2z"/>
          </svg>
        `;
        startAutoplay();
      } else {
        playPauseBtn.innerHTML = `
          <svg viewBox="0 0 18 18">
            <path d="M6 4l8 5-8 5V4z"/>
          </svg>
        `;
        stopAutoplay();
      }
    });
  }

  // Window resize responsiveness helper
  window.addEventListener("resize", updateCarousel);

  // Initial runs
  updateCarousel();
  startAutoplay();
}
