import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    updateDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const paymentList = document.getElementById("paymentList");

async function loadPayments() {

    const querySnapshot = await getDocs(collection(db, "payments"));

    paymentList.innerHTML = "";

    querySnapshot.forEach((paymentDoc) => {

        const payment = paymentDoc.data();

        console.log(paymentDoc.id);
        console.log(payment);

        // Only show pending payments
        if (payment.status !== "pending") return;

        const card = document.createElement("div");

        card.className = "paymentCard";

        card.innerHTML = `
            <h3>₦${payment.amount.toLocaleString()}</h3>

            <p>Status: ${payment.status}</p>

            <button class="approveBtn" data-id="${paymentDoc.id}">
                Approve
            </button>
        `;

        paymentList.appendChild(card);

    });

    addApproveEvents();

}

async function approvePayment(id) {

    // Payment document
    const paymentRef = doc(db, "payments", id);
    const paymentSnap = await getDoc(paymentRef);

    if (!paymentSnap.exists()) return;

    const payment = paymentSnap.data();

    // Fund document
    const fundRef = doc(db, "fund", "progress");
    const fundSnap = await getDoc(fundRef);

    if (!fundSnap.exists()) return;

    const fund = fundSnap.data();

    const newAmount = fund.current + payment.amount;

    // Update fundraiser total
    await updateDoc(fundRef, {

        current: newAmount

    });

    // Mark payment as confirmed
    await updateDoc(paymentRef, {

        status: "confirmed"

    });

    alert("Donation approved!");

    loadPayments();

}

function addApproveEvents() {

    document.querySelectorAll(".approveBtn").forEach(button => {

        button.addEventListener("click", () => {

            approvePayment(button.dataset.id);

        });

    });

}

loadPayments();