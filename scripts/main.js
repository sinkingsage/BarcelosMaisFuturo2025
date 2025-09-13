
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('transparent-nav');
        } else {
            navbar.classList.remove('transparent-nav');
        }
    });

const fg = document.getElementById('bgFront');
let pos = -20;
const speed = 2;

function animateStrip() {
  const width = fg.offsetWidth;

  pos += speed;
  if (pos > width) pos = -width * 0.2;

  const leftPercent = (pos / width) * 100;

  fg.style.maskPosition = `${leftPercent}% 0`;

  requestAnimationFrame(animateStrip);
}

animateStrip();

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    const hero = document.querySelector(".hero-section");

    function adjustHeroPadding() {
        const navbarHeight = navbar.offsetHeight;
        hero.style.paddingTop = navbarHeight + "px";
        hero.style.minHeight = `calc(100vh - ${navbarHeight}px)`;
    }

    adjustHeroPadding();
    window.addEventListener("resize", adjustHeroPadding);
});