// selecting elements
const showMedia = document.querySelectorAll(".show");
let hiddenBox = document.querySelectorAll(".popup-media");
let currentYear = document.querySelector(".year");
currentYear.textContent = new Date().getFullYear();
const currencySymbolLabel = document.querySelector(".currency-symbol");
let percent = 1;
const percentageElement = document.getElementById("percentage");
const preLoader = document.getElementById("pre-loader");
const mainContent = document.querySelector("header");
const loaderText = document.querySelector(".loader-text");
const close = document.getElementById("close");
const bar = document.querySelector(".bar");
const nav = document.querySelector(".nav");

const now = new Date();
console.log(Intl.DateTimeFormat(navigator.language).format(now));
const pastDayIso = "2025-05-18T12:28:10.327Z";
const pastDay = new Date(pastDayIso);
const todayDate = new Date();
const todayDateIso = new Date().toISOString();
const dayssPassed = Math.abs(pastDay - todayDate) / (1000 * 60 * 60 * 24);
// Math.abs(pastDay.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24);
console.log(dayssPassed);

// formatting currency the nigerian way
const Options = {
  style: "currency",
  currency: "NGN",
};
const prizeee = 300000;
const formprizeee = new Intl.NumberFormat("en-NG", Options).format(prizeee);
console.log(formprizeee);

// function to update the loader
function updateLoader() {
  if (percent <= 100) {
    percentageElement.textContent = percent + "%";
    percent++;
    setInterval(updateLoader, 150);
  }
}
updateLoader();
// function to update the loader text and hide the loader and show the page main content wen its fully loaded
window.addEventListener("load", () => {
  setTimeout(() => {
    loaderText.textContent = `Just a moment`;
  }, 400);
  setTimeout(() => {
    loaderText.textContent = `Almost There`;
  }, 800);
  setTimeout(() => {
    preLoader.style.display = "none";
    mainContent.style.display = "flex";
  }, 1500);
});

// opens the side bar at phone screen size
if (bar) {
  bar.addEventListener("click", function () {
    nav.classList.add("active");
  });
}

// closes the side bar at phone screen size
if (close) {
  close.addEventListener("click", function () {
    nav.classList.remove("active");
  });
}

// shows the instructors socails popup
for (let i = 0; i < showMedia.length; i++) {
  showMedia[i].addEventListener("mouseenter", function () {
    for (let index = 0; index < hiddenBox.length; index++) {
      hiddenBox[i].classList.remove("hide");
    }
  });
}
// closes the instructors socails popup
for (let i = 0; i < showMedia.length; i++) {
  showMedia[i].addEventListener("mouseleave", function () {
    setTimeout(() => {
      for (let index = 0; index < hiddenBox.length; index++) {
        hiddenBox[i].classList.add("hide");
      }
    }, 5300);
  });
}
