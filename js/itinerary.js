/* ==========================================
   itinerary.js
========================================== */

const dayButtons = document.querySelectorAll(".day-btn");
const dayContents = document.querySelectorAll(".day-content");

dayButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const target = button.dataset.day;

        dayButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        dayContents.forEach((content) => {

            content.classList.remove("active");

        });

        button.classList.add("active");

        document.getElementById(target).classList.add("active");

    });

});


/* ==========================================
   Google Maps Button
========================================== */

const mapButtons = document.querySelectorAll(".location-tools button:first-child");

mapButtons.forEach((button) => {

    button.addEventListener("click", () => {

        alert("之後可設定 Google Maps 連結");

    });

});


/* ==========================================
   Copy Address
========================================== */

const copyButtons = document.querySelectorAll(".location-tools button:last-child");

copyButtons.forEach((button) => {

    button.addEventListener("click", () => {

        navigator.clipboard.writeText("Address");

        button.innerText = "Copied!";

        setTimeout(() => {

            button.innerText = "Copy Address";

        },1500);

    });

});


/* ==========================================
   Scroll Active Day
========================================== */

const activeButton = document.querySelector(".day-btn.active");

if(activeButton){

    activeButton.scrollIntoView({

        inline:"center",

        behavior:"smooth"

    });

}


/* ==========================================
   Save Current Day
========================================== */

dayButtons.forEach((button)=>{

    button.addEventListener("click",()=>{

        localStorage.setItem(

            "currentDay",

            button.dataset.day

        );

    });

});


const currentDay = localStorage.getItem("currentDay");

if(currentDay){

    dayButtons.forEach(btn=>{

        btn.classList.remove("active");

    });

    dayContents.forEach(page=>{

        page.classList.remove("active");

    });

    const activeBtn = document.querySelector(`[data-day="${currentDay}"]`);

    const activePage = document.getElementById(currentDay);

    if(activeBtn && activePage){

        activeBtn.classList.add("active");

        activePage.classList.add("active");

    }

}


/* ==========================================
   Fade In
========================================== */

document.body.style.opacity = "0";
document.body.style.transition = ".35s";

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});


/* ==========================================
   Ready
========================================== */

console.log("Itinerary Ready 🛫");