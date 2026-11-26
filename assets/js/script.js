//Navigation button On/off
const hamburgerBtn = document.querySelector(".hamburger-button");
const navBar = document.querySelector(".nav-menu");

hamburgerBtn.addEventListener("click", () => {
  navBar.classList.toggle("nav-menu-open");
  document.body.classList.toggle("no-scroll");
});

//hamburger button change to X
hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("hamburger-button-open");
});

//Mobile remove open navbar when click on links
const navLinks = document.querySelectorAll(".nav-menu a");
for (let link of navLinks) {
  link.addEventListener("click", () => {
    navBar.classList.remove("nav-menu-open");
    document.body.classList.remove("no-scroll");
    hamburgerBtn.classList.remove("hamburger-button-open");
  });
}

//Header white background as soon as scrolling starts
const siteHeader = document.querySelector(".site-header");

const headerOnScroll = () => {
  const scrolled = window.scrollY > 10;
  siteHeader.classList.toggle("site-header-solid", scrolled);
};

window.addEventListener("scroll", headerOnScroll, { passive: true });
headerOnScroll();

//Growth rings animation when visible
const growth = document.querySelector(".growth");

if ("IntersectionObserver" in window) {
  const growthObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        growth.classList.add("growth-in");
        growthObserver.disconnect();
      }
    },
    { threshold: 0.45 },
  );
  growthObserver.observe(growth);
} else {
  growth.classList.add("growth-in");
}

//Gallery: photo gets bigger on click
const worksDialog = document.querySelector(".works-dialog");
const worksDialogImg = worksDialog.querySelector(".works-dialog-img");

const worksButtons = document.querySelectorAll(".works-open");
let worksIndex = 0;

//shows photo number "index"; after the last one it goes back to the first
const showWork = (index) => {
  worksIndex = (index + worksButtons.length) % worksButtons.length;
  const thumb = worksButtons[worksIndex].querySelector("img");
  worksDialogImg.removeAttribute("src");
  worksDialogImg.style.setProperty(
    "--ratio",
    thumb.getAttribute("width") / thumb.getAttribute("height"),
  );
  worksDialogImg.src = thumb.getAttribute("src").replace("-600.", "-2000.");
  worksDialogImg.alt = thumb.alt;
};

worksButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showWork(index);
    worksDialog.showModal();
  });
});

//previous / next: buttons and keyboard arrows
document.querySelector(".works-prev").addEventListener("click", () => {
  showWork(worksIndex - 1);
});

document.querySelector(".works-next").addEventListener("click", () => {
  showWork(worksIndex + 1);
});

worksDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showWork(worksIndex - 1);
  if (event.key === "ArrowRight") showWork(worksIndex + 1);
});

//mobile: swipe left / right changes photo
let touchStartX = 0;
let touchStartY = 0;

worksDialog.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  },
  { passive: true },
);

worksDialog.addEventListener("touchend", (event) => {
  const moveX = event.changedTouches[0].clientX - touchStartX;
  const moveY = event.changedTouches[0].clientY - touchStartY;
  //only a clear sideways swipe, not a small or vertical move
  if (Math.abs(moveX) < 50 || Math.abs(moveX) < Math.abs(moveY)) return;
  showWork(moveX < 0 ? worksIndex + 1 : worksIndex - 1);
});

//empty the image, so the previous photo does not flash next time
worksDialog.addEventListener("close", () => {
  //the close event runs a bit later: skip if it has already reopened
  if (!worksDialog.open) worksDialogImg.removeAttribute("src");
});

//click outside closes it, for browsers without closedby (Safari)
if (!("closedBy" in HTMLDialogElement.prototype)) {
  worksDialog.addEventListener("click", (event) => {
    if (event.target === worksDialog) worksDialog.close();
  });
}
