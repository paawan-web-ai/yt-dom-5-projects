let cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (val) => {
  cursor.style.left = val.clientX + "px";
  cursor.style.top = val.clientY + "px";
});
