const MenuOpenButton = document.querySelector("#menu-open-button");
const MenuCloseButton = document.querySelector("#menu-close-button");

MenuOpenButton.addEventListener("click", () => {
    //toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

    //close menu when the close menu is clicked
MenuCloseButton.addEventListener("click", () => MenuOpenButton.click());


document.addEventListener("DOMContentLoaded", function () {

    const policyContent = document.querySelector(".policies-content");

    if (policyContent) {
        bootstrap.ScrollSpy.getOrCreateInstance(policyContent, {
            target: "#policy-nav",
            smoothScroll: true,
            rootMargin: "0px 0px -40%"
        }).refresh();
    }

});

const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});