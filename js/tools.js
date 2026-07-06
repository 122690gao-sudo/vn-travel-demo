/* ==========================================
   tools.js
========================================== */


/* ==========================
   Currency Converter
========================== */

// 可自行修改匯率
const EXCHANGE_RATE = 830;

const twdInput = document.getElementById("twd");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", () => {

    const twd = Number(twdInput.value);

    if (isNaN(twd) || twd <= 0) {

        result.innerHTML = "請輸入金額";

        return;

    }

    const vnd = twd * EXCHANGE_RATE;

    result.innerHTML =
        vnd.toLocaleString() + " VND";

});


/* ==========================
   Hotel Address
========================== */

const hotelAddress = `
M Village Hotel
42 Nguyen Hue,
Ben Nghe Ward,
District 1,
Ho Chi Minh City,
Vietnam
`;

const copyHotel = document.getElementById("copyHotel");

copyHotel.addEventListener("click", () => {

    navigator.clipboard.writeText(hotelAddress);

    copyHotel.innerHTML = "Copied!";

    setTimeout(() => {

        copyHotel.innerHTML = "Copy Address";

    }, 1500);

});


/* ==========================
   Google Maps
========================== */

const mapButton = document.querySelector(".button-group button:last-child");

mapButton.addEventListener("click", () => {

    window.open(
        "https://maps.google.com",
        "_blank"
    );

});


/* ==========================
   Grab Button
========================== */

const grabButton = document.querySelector(".tool-card a");

if (grabButton) {

    grabButton.addEventListener("mouseenter", () => {

        grabButton.style.opacity = ".85";

    });

    grabButton.addEventListener("mouseleave", () => {

        grabButton.style.opacity = "1";

    });

}


/* ==========================
   Save Exchange Rate
========================== */

twdInput.addEventListener("input", () => {

    localStorage.setItem(

        "lastCurrency",

        twdInput.value

    );

});

const lastValue = localStorage.getItem("lastCurrency");

if (lastValue) {

    twdInput.value = lastValue;

}


/* ==========================
   Page Fade
========================== */

document.body.style.opacity = "0";
document.body.style.transition = ".35s";

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});


/* ==========================
   Console
========================== */

console.log("Tools Ready 🇻🇳");