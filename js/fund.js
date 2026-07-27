// =============================
// IMPORTS
// =============================

import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


// =============================
// DONATION BUTTONS
// =============================

const amountButtons = document.querySelectorAll(".donationCard");
const customAmount = document.querySelector(".customAmount");

amountButtons.forEach(button => {

    button.addEventListener("click", () => {

        amountButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const amount = parseInt(
            button.textContent.replace(/[^\d]/g, "")
        );

        customAmount.value = amount;

    });

});


// =============================
// LOAD FIRESTORE DATA
// =============================

async function loadFundData() {

    try {

        const docRef = doc(db, "fund", "progress");
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {

            console.log("Fund document not found.");
            return;

        }

        const data = docSnap.data();

        updateUI(data.current, data.goal);

    } catch (error) {

        console.error("Firestore Error:", error);

    }

}


// =============================
// UPDATE UI
// =============================

function updateUI(raised, goal) {

    const percent = (raised / goal) * 100;

    // Current Amount
    const currentAmount = document.getElementById("currentAmount");

    if (currentAmount) {

        currentAmount.textContent =
            "₦" + raised.toLocaleString();

    }

    // Percentage
    const goalPercent = document.getElementById("goalPercent");

    if (goalPercent) {

        goalPercent.textContent =
            Math.round(percent) + "% Complete";

    }

    // Remaining
    const remaining = document.getElementById("remainingAmount");

    if (remaining) {

        remaining.textContent =
            "₦" + (goal - raised).toLocaleString() + " remaining";

    }

    // Progress Bar
    gsap.set(".progressFill", {
        width: "0%"
    });

    gsap.to(".progressFill", {

        width: percent + "%",

        duration: 2,

        ease: "power2.out"

    });

    // Animated Counter
    const money = {
        value: 0
    };

    gsap.to(money, {

        value: raised,

        duration: 2,

        ease: "power2.out",

        onUpdate() {

            if (currentAmount) {

                currentAmount.textContent =
                    "₦" + Math.floor(money.value).toLocaleString();

            }

        }

    });

}


// =============================
// PAGE ANIMATIONS
// =============================

gsap.from(".fundCard", {

    y: 50,

    opacity: 0,

    duration: 1,

    ease: "power3.out"

});

gsap.from(".donationCard", {

    y: 30,

    opacity: 1,

    duration: 0.6,

    stagger: 0.12,

    delay: 0.4

});


// =============================
// START
// =============================

loadFundData();


const continueButton = document.querySelector(".fundButton");

continueButton.addEventListener("click", () => {

    const amount = customAmount.value;

    if (!amount || amount <= 0) {

        alert("Please select or enter an amount.");

        return;

    }

    localStorage.setItem("donationAmount", amount);

    window.location.href = "payment.html";

});