// opens and closes the menu

const button = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open); // the css does the moving
  button.setAttribute("aria-expanded", open);
  menu.inert = !open; // a closed menu can't be reached with the keyboard
}

button.addEventListener("click", () => {
  const isOpen = document.body.classList.contains("menu-open");
  setMenu(!isOpen);
});

// close when a link is clicked or escape is pressed
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
