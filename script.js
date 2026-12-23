const hmb = document.querySelector("#hmb");
const headerEl = document.querySelector("header");
const navLinks = document.querySelectorAll("header nav a");

hmb.addEventListener("click", () => {
    headerEl.classList.toggle("active");
});

navLinks.forEach((link) => {
    link.addEventListener("click" ,() => {
        headerEl.classList.remove("active");
    })
});


const swiper = new Swiper(".swiper", {
    navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
    },
    loop: true,
    speed: 800,
    slidesPerView: 1,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
});

const menuTabs = document.querySelectorAll(".menu-tab button");
const menuContents = document.querySelectorAll(".menu-content");

menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        menuTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");
        menuContents.forEach((item) => {
            item.classList.remove("active");
        });

        const targetId = tab.dataset.id;
        const targetContent = document.getElementById(targetId);
        targetContent.classList.add("active");
    });
});

const menuItems = document.querySelectorAll(".menu-item");
const menuCover = document.querySelector(".modal-cover");
const menuClose = document.querySelector(".modal-close");
const menuImg = document.querySelector(".modal-img");
const menuTitle = document.querySelector(".modal-title");
const menuPrice = document.querySelector(".modal-price");

menuItems.forEach((item) => {
    item.addEventListener("click",() => {
        const image = item.querySelector("img");
        menuImg.src = image.src;
        const title = item.querySelector("h3");
        menuTitle.textContent = title.textContent;
        const price = item.querySelector("p");
        menuPrice.textContent = price.textContent;
        menuCover.classList.add("active");
    });
});

menuClose.addEventListener("click", () => {
    menuCover.classList.remove("active");
});

menuCover.addEventListener("click", (e) => {
    if(e.target === menuCover) {
        menuCover.classList.remove("active");
    }
});


const accordionQuestion = document.querySelectorAll(".accordion-question");

accordionQuestion.forEach((question) => {
    question.addEventListener("click", () => {
        const parent = question.parentElement;
        parent.classList.toggle("active");
    });
});