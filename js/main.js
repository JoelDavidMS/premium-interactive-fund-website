// =============================
// ELEMENTS
// =============================

const glow = document.getElementById("cursorGlow");
const typing = document.getElementById("typing");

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

        document.getElementById("story").innerHTML =
            "I built this little interactive experience to show how I really need the money. If you're here, thanks for taking a look ❤️";

    }

}

setTimeout(type, 3600);