class Sprout{

    constructor(){

        // =============================
        // ELEMENTS
        // =============================

        this.blob=document.getElementById("blob");
        this.blobMascot=document.querySelector(".blobMascot");
        this.shadow=document.querySelector(".blobShadow");
        this.message=document.getElementById("blobMessage");
        this.fundButton=document.querySelector(".fundButton");

        this.pupils=document.querySelectorAll(".pupil");
        this.eyes=document.querySelectorAll(".eye");

        const isTouchDevice ='ontouchstart' in window || navigator.maxTouchPoints > 0;



        // =============================
        // VARIABLES
        // =============================

        this.clickCount=0;

        this.currentMessage=0;

        this.isSleeping=false;

        this.idleTime=0;



        this.messages=[

            "Hi! I'm Sprout 🌱",

            "Welcome to Joel-David's website 😊",

            "I'm saving up for awesome projects 💻",

            "Help me fill my pool 💚",

            "Thanks for visiting 😄",

            "You're awesome!",

            "Keep exploring 👀",

            "You're making me happy 🌟"

        ];



        this.idleMessages=[

            "Psst... 👀",

            "Tap me 😊",

            "I'm friendly 🌱",

            "Still here? 👀",

            "Click me! ✨"

        ];



        // =============================
        // START EVERYTHING
        // =============================

        this.float();

        this.breathe();

        this.blinkEyes();

        this.followMouse();

        this.clickEvents();

        this.hoverEvents();

        this.startIdle();

    }

        float(){

        gsap.to(this.blobMascot,{

            y:-12,

            duration:2,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut"

        });

        gsap.to(this.shadow,{

            scale:.82,

            opacity:.25,

            duration:2,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut"

        });

    }

        breathe(){

        gsap.to(this.blob,{

            scaleX:1.02,

            scaleY:.98,

            duration:1.3,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut"

        });

    }

        blinkEyes(){

        gsap.to(this.eyes,{

            scaleY:.08,

            duration:.08,

            repeat:1,

            yoyo:true,

            transformOrigin:"center"

        });

        setTimeout(()=>{

            this.blinkEyes();

        },Math.random()*4000+2500);

    }

        followMouse(){

        document.addEventListener("mousemove",(e)=>{

            const x=(e.clientX/window.innerWidth)-0.5;

            const y=(e.clientY/window.innerHeight)-0.5;



            gsap.to(this.blob,{

                rotation:x*18,

                x:x*10,

                duration:.4,

                ease:"power2.out"

            });



            this.pupils.forEach(pupil=>{

                gsap.to(pupil,{

                    x:x*6,

                    y:y*6,

                    duration:.2

                });

            });

        });

    }

       clickEvents(){

    this.blob.addEventListener("click",()=>{

        this.clickCount++;

        gsap.timeline()

        .to(this.blob,{
            scale:.88,
            duration:.08
        })

        .to(this.blob,{
            scale:1.15,
            rotation:10,
            duration:.18,
            ease:"back.out(3)"
        })

        .to(this.blob,{
            scale:1,
            rotation:0,
            duration:.35,
            ease:"bounce.out"
        });

        if(this.clickCount===10){

            this.say("😂 You're really curious!");

        }

        else if(this.clickCount===20){

            this.say("🏆 Secret unlocked!");

        }

        else if(this.clickCount===30){

            this.say("💚 You're officially my best friend!");

        }

        else{

            this.say(this.messages[this.currentMessage]);

            this.currentMessage++;

            if(this.currentMessage>=this.messages.length){

                this.currentMessage=0;

            }

        }

    });

}

    hoverEvents(){

    this.blob.addEventListener("mouseenter",()=>{

        gsap.to(this.blob,{

            scale:1.08,

            rotation:8,

            duration:.25

        });

    });



    this.blob.addEventListener("mouseleave",()=>{

        gsap.to(this.blob,{

            scale:1,

            rotation:0,

            duration:.25

        });

    });




    this.fundButton.addEventListener("mouseenter",()=>{

        this.say("Let's do this! ❤️");

        gsap.to(this.eyes,{

            scale:1.15,

            duration:.2

        });

    });


    blob.addEventListener("touchend",()=>{

    gsap.to(blob,{
        scale:1,
        rotation:0,
        duration:.25
    });

});


    fundButton.addEventListener("touchstart",()=>{

    sprout.say("Let's do this! ❤️");

    gsap.to(".eye",{
        scale:1.15,
        duration:.2
    });

  });


  blob.addEventListener("touchstart",()=>{

    gsap.to(blob,{
        scale:1.08,
        rotation:8,
        duration:.25
    });

  });



    this.fundButton.addEventListener("mouseleave",()=>{

        gsap.to(this.eyes,{

            scale:1,

            duration:.2

        });

    });

}

say(text){

    this.message.textContent=text;

    this.message.classList.add("show");

    clearTimeout(this.message.timer);

    this.message.timer=setTimeout(()=>{

        this.message.classList.remove("show");

    },2200);

}

startIdle(){

    setInterval(()=>{

        const random=Math.floor(

            Math.random()*this.idleMessages.length

        );

        this.say(this.idleMessages[random]);

    },15000);

}








}

const sprout = new Sprout();

