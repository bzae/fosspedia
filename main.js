// MenuBurger SECTION
const menu = document.getElementById("card-menu");
const burger = document.getElementById("burger");

function MenuBurger() {
    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

document.addEventListener("click", function(event) {
    if (!menu.contains(event.target) && !burger.contains(event.target)) {
        menu.style.display = "none";
    }
});

// DesConcept SECTION

const chevron = document.getElementById("header-philo");
const contentDesc = document.getElementById("p-about");

function DesConcept() {
    const isOpen = chevron.classList.toggle("active");

    contentDesc.style.display = isOpen ? "block" : "none";
}