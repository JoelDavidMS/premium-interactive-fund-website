document.addEventListener(
"mousemove",
(e)=>{


let x =
(e.clientX/window.innerWidth)*100;


let y =
(e.clientY/window.innerHeight)*100;



document.body.style.background=`

radial-gradient(
circle at ${x}% ${y}%,
rgba(200,240,255,.5),
transparent 30%
),


radial-gradient(
circle at 80% 30%,
rgba(200,255,190,.4),
transparent 35%
),


radial-gradient(
circle at 40% 90%,
rgba(230,210,255,.4),
transparent 40%
),


#faf9f5

`;



});