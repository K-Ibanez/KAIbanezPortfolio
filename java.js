const carousels = document.querySelectorAll(".project-carousel");

carousels.forEach((carousel) => {

	const slides = carousel.querySelectorAll(".project-slide");
	let currentSlide = 0;

	function nextSlide() {
		slides[currentSlide].classList.remove("active");

		currentSlide++;

		if (currentSlide >= slides.length) {
			currentSlide = 0;
		}

		slides[currentSlide].classList.add("active");
	}

	setInterval(nextSlide, 5000);

});