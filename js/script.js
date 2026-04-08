// =========================
// BACK TO TOP BUTTON
// =========================
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =========================
// NAVBAR ACTIVE LINK
// =========================
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});

// =========================
// SIMPLE WELCOME MESSAGE
// =========================
console.log("Nails by Tania website loaded successfully");
// =========================
// GALLERY FILTER
// =========================
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filterValue = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active-filter");
                btn.classList.remove("btn-book");
                btn.classList.add("btn-outline-dark");
            });

            button.classList.add("active-filter");
            button.classList.add("btn-book");
            button.classList.remove("btn-outline-dark");

            galleryItems.forEach(function (item) {
                const category = item.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}
// =========================
// BOOKING FORM VALIDATION
// =========================
const bookingForm = document.getElementById("bookingForm");
const fullName = document.getElementById("fullName");
const emailAddress = document.getElementById("emailAddress");
const phoneNumber = document.getElementById("phoneNumber");
const serviceSelect = document.getElementById("serviceSelect");
const bookingDate = document.getElementById("bookingDate");
const bookingTime = document.getElementById("bookingTime");
const notes = document.getElementById("notes");
const bookingMessage = document.getElementById("bookingMessage");
const charCount = document.getElementById("charCount");

if (notes && charCount) {
    notes.addEventListener("input", function () {
        if (notes.value.length > 200) {
            notes.value = notes.value.substring(0, 200);
        }
        charCount.textContent = notes.value.length;
    });
}

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        bookingMessage.classList.remove("booking-success", "booking-error");

        if (
            fullName.value.trim() === "" ||
            emailAddress.value.trim() === "" ||
            phoneNumber.value.trim() === "" ||
            serviceSelect.value.trim() === "" ||
            bookingDate.value.trim() === "" ||
            bookingTime.value.trim() === ""
        ) {
            bookingMessage.textContent = "Please fill in all required fields.";
            bookingMessage.classList.add("booking-error");
            return;
        }

        if (!emailAddress.value.includes("@") || !emailAddress.value.includes(".")) {
            bookingMessage.textContent = "Please enter a valid email address.";
            bookingMessage.classList.add("booking-error");
            return;
        }

        bookingMessage.textContent = "Your booking request has been submitted successfully!";
        bookingMessage.classList.add("booking-success");

        bookingForm.reset();
        charCount.textContent = "0";
    });
}
// =========================
// CONTACT FORM VALIDATION
// =========================
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactSubject = document.getElementById("contactSubject");
const contactMessageText = document.getElementById("contactMessageText");
const contactMessageBox = document.getElementById("contactMessageBox");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        contactMessageBox.classList.remove("booking-success", "booking-error");

        if (
            contactName.value.trim() === "" ||
            contactEmail.value.trim() === "" ||
            contactSubject.value.trim() === "" ||
            contactMessageText.value.trim() === ""
        ) {
            contactMessageBox.textContent = "Please complete all contact form fields.";
            contactMessageBox.classList.add("booking-error");
            return;
        }

        if (!contactEmail.value.includes("@") || !contactEmail.value.includes(".")) {
            contactMessageBox.textContent = "Please enter a valid email address.";
            contactMessageBox.classList.add("booking-error");
            return;
        }

        contactMessageBox.textContent = "Your message has been sent successfully!";
        contactMessageBox.classList.add("booking-success");

        contactForm.reset();
    });
}