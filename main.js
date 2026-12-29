// Menu burger
const menu = document.getElementById("card-menu");
const burger = document.getElementById("burger");

burger.addEventListener("click", function() {
    const isOpen = menu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", function(event) {
    if (!menu.contains(event.target) &&
        !burger.contains(event.target)) {
        menu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", false);
    }
});

// Notre philosophie
const philoHeader = document.getElementById("header-philo");
const contentDesc = document.getElementById("p-about");

philoHeader.addEventListener("click", function() {
    const isOpen = philoHeader.classList.toggle("active");
    contentDesc.hidden = !isOpen;
    philoHeader.setAttribute("aria-expanded", isOpen);
});