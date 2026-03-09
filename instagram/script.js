const stories = [
  {
    id: 1,
    username: "alex",
    dp: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    story: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    id: 2,
    username: "sophia",
    dp: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    story: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: 3,
    username: "michael",
    dp: "https://images.unsplash.com/photo-1749742756654-1468ccc3c0ad?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    story: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  },
  {
    id: 4,
    username: "emma",
    dp: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    story: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    id: 5,
    username: "david",
    dp: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    story: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
];

let clutter = "";

stories.forEach((val, idx) => {
  clutter += `<div  class="story">
                <img id ="${idx}" src="${val.dp}"
                    alt="">
            </div>`;
});

let instagramstory = document.querySelector(".insta-stories");

instagramstory.innerHTML = clutter;

instagramstory.addEventListener("click", (dets) => {
  //   console.log(stories[dets.target.id].story);
  let value = stories[dets.target.id].story;
  let fullscreen = document.querySelector("#full-screen");
  fullscreen.style.display = "block";

  fullscreen.style.backgroundImage = `url(${value})`;

  setTimeout(() => {
    fullscreen.style.display = "none";
  }, 3000);
});
