let circles = document.querySelectorAll('.circle');
const length = circles.length;
let currentIndex = 0;
let isThrottled = false;

document.addEventListener('wheel', (event) => {
  if (isThrottled) return;

  circles[currentIndex].classList.remove('active')
  if (event.deltaY > 0) {
    currentIndex = (currentIndex + 1) % length;
  } else {
    currentIndex = (currentIndex - 1 + length) % length;
  }
  circles[currentIndex].classList.add('active')

  isThrottled = true;
  setTimeout(() => {
    isThrottled = false
  }, 200)
})







