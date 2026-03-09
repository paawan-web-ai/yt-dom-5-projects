let btn = document.querySelector(".card button");
let p = document.querySelector(".card p");
let element = 0;

btn.addEventListener("click", () => {
  if (element === 0) {
    btn.innerHTML = "Unfollow";
    p.innerHTML = "Friends";
    p.style.color = "green";
    element = 1;
  } else {
    btn.innerHTML = "Follow";
    p.innerHTML = "Stranger";
    p.style.color = "red";
    element = 0;
  }
});
