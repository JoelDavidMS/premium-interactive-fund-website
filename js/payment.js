import { db } from "./firebase.js";

import {

    collection,
    addDoc,
    serverTimestamp

} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const amount = localStorage.getItem("donationAmount");

const paymentAmount = document.getElementById("paymentAmount");

if (amount) {

    paymentAmount.textContent =
        "₦" + Number(amount).toLocaleString();

}

const copyButton = document.getElementById("copyButton");
const accountNumber = document.getElementById("accountNumber");

copyButton.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(accountNumber.textContent.trim());

        copyButton.textContent = "✅ Copied!";

        setTimeout(() => {

            copyButton.textContent = "📋 Copy Account Number";

        }, 2000);

    } catch (error) {

        alert("Unable to copy. Please copy it manually.");

    }

});

const confirmButton =
document.getElementById("confirmPayment");

confirmButton.addEventListener("click", async () => {

    try {

        const amount = Number(
            localStorage.getItem("donationAmount")
        );

        await addDoc(collection(db, "payments"), {

            amount: amount,

            status: "pending",

            createdAt: serverTimestamp()

        });

        alert("Thank you! Your payment is waiting for confirmation.");

    }

    catch(error){

        console.error(error);

        alert("Something went wrong.");

    }

});