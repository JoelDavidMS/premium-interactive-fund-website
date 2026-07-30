import {
    db,
    collection,
    getDocs
} from "./firebase.js";

const goal = 40000;

async function loadDonations() {

    let current = 0;

    const snapshot = await getDocs(collection(db, "payments"));

    snapshot.forEach(doc => {

        const data = doc.data();

        if (data.status === "confirmed") {
            current += Number(data.amount || 0);
        }

    });

    updateProgress(current);

}


function updateProgress(current){

    const percent = (current / goal) * 100;
    const remaining = goal - current;

    gsap.to(".progressFill",{
        width: percent + "%",
        duration:2,
        ease:"power2.out"
    });

    gsap.to(".liquid",{
        height: percent + "%",
        duration:2,
        ease:"power2.out"
    });


    document.getElementById("goalPercent").textContent =
        Math.round(percent) + "% Complete";


    document.getElementById("remainingAmount").textContent =
        "₦" + remaining.toLocaleString() + " remaining";


    const currentAmount =
        document.getElementById("currentAmount");


    const money = { value: 0 };


    gsap.to(money,{
        value: current,
        duration:2,
        ease:"power2.out",

        onUpdate(){

            currentAmount.textContent =
                "₦" + Math.floor(money.value).toLocaleString();

        }
    });

}


window.addEventListener("load", loadDonations);