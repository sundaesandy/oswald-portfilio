
const track = document.getElementById("carouselTrack");
const dotsContainer = document.getElementById("dots");
const slideNumber = document.getElementById("slideNumber");

let currentSlide = 0;

const totalSlides = track.children.length;

// CREATE DOTS
for (let i = 0; i < totalSlides; i++) {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    dot.addEventListener("click", function() {
        currentSlide = i;
        updateCarousel();
    });

    dotsContainer.appendChild(dot);
}

// UPDATE CAROUSEL
function updateCarousel() {

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    const dots = document.querySelectorAll(".dot");

    dots.forEach(function(dot, index) {
        dot.classList.toggle("active", index === currentSlide);
    });

    slideNumber.textContent =
        `0${currentSlide + 1} / 0${totalSlides}`;
}

// NEXT SLIDE
function nextSlide() {

    currentSlide++;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    updateCarousel();
}

// PREVIOUS SLIDE
function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    updateCarousel();
}

// AUTOMATIC SLIDING
let autoSlide = setInterval(nextSlide, 5000);

// INITIALIZE
updateCarousel();
