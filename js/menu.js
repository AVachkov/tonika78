const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("header nav");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});