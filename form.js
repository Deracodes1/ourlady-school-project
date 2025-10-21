const openRegBtn = document.querySelectorAll(".reg-btn");
const closeRegBtn = document.querySelector(".close-reg");
const regForm = document.querySelector(".reg-form");
const overLay = document.querySelector(".overlay");

for (let i = 0; i < openRegBtn.length; i++) {
  openRegBtn[i].addEventListener("click", function () {
    regForm.classList.remove("hide");
    overLay.classList.remove("hide");
  });
}

closeRegBtn.addEventListener("click", function () {
  regForm.classList.add("hide");
  overLay.classList.add("hide");
});

overLay.addEventListener("click", function () {
  regForm.classList.add("hide");
  overLay.classList.add("hide");
});
