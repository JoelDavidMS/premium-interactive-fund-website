// =============================
// ELEMENTS
// =============================

const glow = document.getElementById("cursorGlow");
const blob = document.getElementById("blob");
const puppy = document.querySelector(".puppyFace");

const background = document.getElementById("background");
const scene = document.getElementById("scene");
const leftCard = document.getElementById("leftCard");
const rightCard = document.getElementById("rightCard");
const fundButton = document.querySelector(".fundButton");

const typing = document.getElementById("typing");
const story = document.getElementById("story");
const blobMascot = document.querySelector(".blobMascot");
const shadow = document.querySelector(".blobShadow");


// =============================
// CURSOR GLOW
// =============================

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});


// =============================
// LOADER
// =============================

window.addEventListener("load", () => {

    setTimeout(() => {

        gsap.to(".loader", {

            opacity: 0,
            duration: 1,

            onComplete() {

                document.querySelector(".loader").remove();

            }

        });

        gsap.from("nav", {

            y: -100,
            opacity: 0,
            duration: 1

        });

        gsap.from(".leftCard", {

            x: -100,
            opacity: 0,
            duration: 1

        });

        gsap.from(".rightCard", {

            x: 100,
            opacity: 0,
            duration: 1



        });


   

const current = 2450;
const goal = 40000;

const percent = (current / goal) * 100;
const remaining = goal - current;

// Progress bar
gsap.to(".progressFill",{

    width: percent + "%",

    duration:2,

    ease:"power2.out"

});

// Tank water
gsap.to(".liquid",{

    height: percent + "%",

    duration:2,

    ease:"power2.out"

});

// Percentage text
document.getElementById("goalPercent").textContent =
Math.round(percent) + "% Complete";

// Remaining amount
document.getElementById("remainingAmount").textContent =
"₦" + remaining.toLocaleString() + " remaining";

// Money counter
const currentAmount = document.getElementById("currentAmount");

let money = {

    value:0

};

gsap.to(money,{

    value:current,

    duration:2,

    ease:"power2.out",

    onUpdate(){

        currentAmount.textContent =
        "₦" + Math.floor(money.value).toLocaleString();

    }

});


        

    }, 2600);

});


// =============================
// VANILLA TILT
// =============================

VanillaTilt.init(document.querySelectorAll(".card"), {

    max: 8,
    speed: 400,
    glare: true,
    "max-glare": 0.2

});


// =============================
// TYPING EFFECT
// =============================

const text = "Hi, I'm Joel-David";

let index = 0;

function type() {

    if (index < text.length) {

        typing.innerHTML += text[index];

        index++;

        setTimeout(type, 100);

    } else {

        story.innerHTML =
            "I built this little interactive experience because asking in a normal way felt boring. If you're here, thanks for taking a look ❤️";

    }

}

setTimeout(type, 3600);
