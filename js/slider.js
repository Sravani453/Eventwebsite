const container = document.querySelector(".scroll-container");

let scrollAmount = 0;
const scrollStep = 1; // smooth speed

function autoScroll() {
  scrollAmount += scrollStep;

  if (scrollAmount >= container.scrollWidth - container.clientWidth) {
    scrollAmount = 0;
  }

  container.scrollLeft = scrollAmount;
  requestAnimationFrame(autoScroll);
}

autoScroll();
