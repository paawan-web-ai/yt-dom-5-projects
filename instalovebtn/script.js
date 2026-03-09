let i = document.querySelector("#container i");
let img = document.querySelector("#container ");

img.addEventListener("dblclick", () => {
  i.style.transform = "translate(-50%, -50%) scale(1)";
  i.style.opacity = "1";
  setTimeout(() => {
    i.style.opacity = "0";
  }, 900);
  setTimeout(() => {
    i.style.transform = "translate(-50%, -50%) scale(0)";
  }, 1000);
});
