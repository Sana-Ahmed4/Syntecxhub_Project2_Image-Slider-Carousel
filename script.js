let slideIndex = 0;
let slides = document.getElementsByClassName("slides");
let dots = document.getElementsByClassName("dot");
let timer;

function showSlide(n) {
  if (n >= slides.length) { slideIndex = 0; }
  if (n < 0) { slideIndex = slides.length - 1; }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex].style.display = "block";
  dots[slideIndex].className += " active";
}

function nextSlide(n) {
  slideIndex += n;
  showSlide(slideIndex);
  resetTimer();
}

function currentSlide(n) {
  slideIndex = n;
  showSlide(slideIndex);
  resetTimer();
}
function autoPlay() {
  slideIndex++;
  showSlide(slideIndex);
  timer = setTimeout(autoPlay, 5000); 
}

function resetTimer() {
  clearTimeout(timer);
  timer = setTimeout(autoPlay, 5000);
}

document.querySelector(".prev").addEventListener("click", () => nextSlide(-1));
document.querySelector(".next").addEventListener("click", () => nextSlide(1));

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", () => currentSlide(i));
}

showSlide(slideIndex);
autoPlay();
