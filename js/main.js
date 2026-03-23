let colors = document.querySelectorAll(".container div");
let show = document.querySelector(".show");
for (let i = 0; i < colors.length; i++) {
  colors[i].style.opacity = 0.5;
  colors[i].addEventListener("click", function () {
    localStorage.setItem("color", getComputedStyle(colors[i]).backgroundColor);
    showColor();
  });
}
showColor();
function showColor() {
  if (localStorage.getItem("color")) {
    show.style.backgroundColor = localStorage.getItem("color");
  }
  for (let j = 0; j < colors.length; j++) {
    colors[j].style.opacity = 0.5;
    if (
      getComputedStyle(colors[j]).backgroundColor ===
      localStorage.getItem("color")
    ) {
      colors[j].style.opacity = 1;
    }
  }
}
