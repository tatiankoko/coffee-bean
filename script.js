const categoryToggles =
    document.querySelectorAll(".menu__toggle-button");

const productsBoxes =
    document.querySelectorAll(".product-box");

if (categoryToggles.length > 0 && productsBoxes.length > 0) {
    categoryToggles.forEach((toggle, index) => {
        toggle.addEventListener("change", () => {
            showCategory(index)
        })
    })
}

const showCategory = (index) => {
    productsBoxes.forEach((productBox, i) => {
        if (i === index) {
            productBox.classList.add("product-box_visible")
        } else {
            productBox.classList.remove("product-box_visible")
        }
    })
}

const hamburgerMenuEl = document.querySelector(".hamburger-menu");
const navEl = document.querySelector(".nav-links");
const hamburgerCheckboxEl = document.getElementById("hamburger-checkbox");

if (hamburgerMenuEl && navEl) {
    hamburgerMenuEl.addEventListener("change", () => {
        navEl.classList.toggle("show-menu");
    });

    navEl.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (hamburgerCheckboxEl) {
                hamburgerCheckboxEl.checked = false;
            }
            navEl.classList.remove("show-menu");
        });
    });
}

const bookingFormEl = document.querySelector(".booking");
const bookingMessageEl = document.querySelector(".booking__message");

if (bookingFormEl && bookingMessageEl) {
    bookingFormEl.addEventListener("submit", (event) => {
        event.preventDefault();
        bookingMessageEl.textContent = "Спасибо! Мы свяжемся с вами для подтверждения брони.";
        bookingFormEl.reset();
    });
}

const headerEl = document.querySelector(".header");

if (headerEl) {
    const updateScrollPadding = () => {
        document.documentElement.style.scrollPaddingTop = `${headerEl.offsetHeight - 16}px`;
    };

    window.addEventListener("resize", updateScrollPadding);

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateScrollPadding);
    }

    updateScrollPadding();
}
