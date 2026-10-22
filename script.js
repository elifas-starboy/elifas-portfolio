const menu_icon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menu_icon.onclick = () => {
  menu_icon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};
