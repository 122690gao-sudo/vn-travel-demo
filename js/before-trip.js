/* ==========================================
   before-trip.js
========================================== */


/* ==========================
   Accordion
========================== */

const accordions = document.querySelectorAll(".accordion");

accordions.forEach((accordion) => {

    const title = accordion.querySelector(".accordion-title");

    title.addEventListener("click", () => {

        accordion.classList.toggle("active");

    });

});


/* ==========================
   Packing Checklist
========================== */

const packingCheckboxes = document.querySelectorAll(
    ".accordion-content input[type='checkbox']"
);

const packingStorageKey = "packingChecklist";

const savedPacking =
    JSON.parse(localStorage.getItem(packingStorageKey)) || [];

packingCheckboxes.forEach((checkbox, index) => {

    checkbox.checked = savedPacking[index] || false;

    checkbox.addEventListener("change", () => {

        savedPacking[index] = checkbox.checked;

        localStorage.setItem(
            packingStorageKey,
            JSON.stringify(savedPacking)
        );

    });

});


/* ==========================
   Travel Documents
========================== */

const documentButtons = document.querySelectorAll(".document-item button");

documentButtons.forEach((button) => {

    button.addEventListener("click", () => {

        alert("之後可放 PDF、圖片或雲端連結。");

    });

});


/* ==========================
   Recommended Apps
========================== */

const appLinks = document.querySelectorAll(".app-item a");

appLinks.forEach((link) => {

    link.addEventListener("mouseenter", () => {

        link.style.opacity = ".75";

    });

    link.addEventListener("mouseleave", () => {

        link.style.opacity = "1";

    });

});


/* ==========================
   Auto Open First Accordion
========================== */

if (accordions.length > 0) {

    accordions[0].classList.add("active");

}


/* ==========================
   Smooth Fade
========================== */

document.body.style.opacity = "0";
document.body.style.transition = ".35s";

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


/* ==========================
   Page Ready
========================== */

console.log("Before Trip Ready ✈️");