
const container = document.querySelector('.slider-container-fluid');

let scrollStep = 1;
let scrollSpeed = 50;

function autoScroll() {
  container.scrollLeft += scrollStep;

  if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
    container.scrollLeft = 0;
  }
}

setInterval(autoScroll, scrollSpeed);


   window.addEventListener("DOMContentLoaded", () => {
    const teamSlider = document.getElementById("teamSlider");

    setInterval(() => {
      if (teamSlider) {
        teamSlider.scrollBy({ left: 270, behavior: 'smooth' });

        // Loop back if at end
        if (
          teamSlider.scrollLeft + teamSlider.clientWidth >= teamSlider.scrollWidth - 1
        ) {
          teamSlider.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
    }, 3000); // scroll every 3 secs
  });


  let scrollInterval = setInterval(autoScroll, scrollSpeed);

  // Pause on hover
  container.addEventListener('mouseenter', () => clearInterval(scrollInterval));
  container.addEventListener('mouseleave', () => {
    scrollInterval = setInterval(autoScroll, scrollSpeed);
  });
   function toggleMenu() {
    const menu = document.getElementById("slideMenu");
    if (menu.style.width === "250px") {
      menu.style.width = "0";
    } else {
      menu.style.width = "250px";
    }
  }
 