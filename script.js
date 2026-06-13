// ==========================
// DIOS TE AMA V2
// ==========================

// --------------------------
// APERTURA CINEMATOGRÁFICA
// --------------------------

const introLines = [
  "Antes de continuar...",
  "Respira.",
  "Dios te conoce.",
  "Dios te ama."
];

const typingLine =
document.getElementById("typing-line");

const continueBtn =
document.getElementById("continueBtn");

let currentLine = 0;
let currentChar = 0;

function typeWriter(){

  if(currentLine >= introLines.length){

    continueBtn.classList.remove("hidden");
    return;

  }

  const text =
  introLines[currentLine];

  if(currentChar < text.length){

    typingLine.innerHTML +=
    text.charAt(currentChar);

    currentChar++;

    setTimeout(typeWriter,75);

  }else{

    setTimeout(()=>{

      typingLine.innerHTML = "";

      currentChar = 0;

      currentLine++;

      typeWriter();

    },1400);

  }

}

typeWriter();

// --------------------------
// CONTINUAR
// --------------------------

continueBtn.addEventListener(
"click",
()=>{

document
.getElementById("heart-section")
.scrollIntoView({
behavior:"smooth"
});

}
);

// --------------------------
// RESPUESTAS CORAZÓN
// --------------------------

const heartData = {

solo:{
title:"No estás solo.",
message:
"Aunque a veces parezca que nadie entiende lo que estás viviendo, Dios sigue cerca de ti.",
verse:
"Nunca te dejaré ni te abandonaré. — Hebreos 13:5"
},

miedo:{
title:"No tengas miedo.",
message:
"Dios conoce tus preocupaciones y camina contigo incluso cuando no puedes verlo.",
verse:
"No temas, porque yo estoy contigo. — Isaías 41:10"
},

cansado:{
title:"Puedes descansar.",
message:
"Dios ve tu cansancio y conoce el peso que has llevado.",
verse:
"Vengan a mí todos los que están cansados. — Mateo 11:28"
},

perdido:{
title:"Todavía hay un camino.",
message:
"Incluso cuando no sabes qué hacer, Dios sigue guiando tus pasos.",
verse:
"Yo soy el camino. — Juan 14:6"
},

esperanza:{
title:"Hay esperanza.",
message:
"Tu historia aún no termina. Dios sigue obrando.",
verse:
"Porque yo sé los planes que tengo para ustedes. — Jeremías 29:11"
}

};

const cards =
document.querySelectorAll(".heart-card");

const responseBox =
document.getElementById("heart-response");

const responseTitle =
document.getElementById("response-title");

const responseMessage =
document.getElementById("response-message");

const responseVerse =
document.getElementById("response-verse");

cards.forEach(card=>{

card.addEventListener(
"click",
()=>{

const state =
card.dataset.state;

responseTitle.textContent =
heartData[state].title;

responseMessage.textContent =
heartData[state].message;

responseVerse.textContent =
heartData[state].verse;

responseBox.classList.add("active");

}

);

});

// --------------------------
// VERSÍCULOS
// --------------------------

const verses = [

"Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito. — Juan 3:16",

"El Señor está cerca de los quebrantados de corazón. — Salmos 34:18",

"Todo lo puedo en Cristo que me fortalece. — Filipenses 4:13",

"No se turbe vuestro corazón. — Juan 14:1",

"Nada nos podrá separar del amor de Dios. — Romanos 8:39",

"Jehová es mi pastor; nada me faltará. — Salmos 23:1",

"Confía en Jehová con todo tu corazón. — Proverbios 3:5",

"La paz de Dios guardará sus corazones. — Filipenses 4:7"

];

const verseText =
document.getElementById("dailyVerse");

const verseBtn =
document.getElementById("newVerse");

function loadVerse(){

const random =
Math.floor(
Math.random()*verses.length
);

verseText.style.opacity = 0;

setTimeout(()=>{

verseText.textContent =
verses[random];

verseText.style.opacity = 1;

},250);

}

loadVerse();

verseBtn.addEventListener(
"click",
loadVerse
);

// --------------------------
// MODAL ORACIÓN
// --------------------------

const prayerModal =
document.getElementById("prayerModal");

const approachBtn =
document.getElementById("approachBtn");

const closeModal =
document.getElementById("closeModal");

const closePrayer =
document.getElementById("closePrayer");

if(approachBtn){

approachBtn.addEventListener(
"click",
()=>{

prayerModal.classList.add("show");

}
);

}

if(closeModal){

closeModal.addEventListener(
"click",
()=>{

prayerModal.classList.remove("show");

}
);

}

if(closePrayer){

closePrayer.addEventListener(
"click",
()=>{

prayerModal.classList.remove("show");

}
);

}

window.addEventListener(
"click",
(e)=>{

if(e.target === prayerModal){

prayerModal.classList.remove("show");

}

}
);

// --------------------------
// COMPARTIR
// --------------------------

const shareBtn =
document.getElementById("shareBtn");

if(shareBtn){

shareBtn.addEventListener(
"click",
async ()=>{

try{

if(navigator.share){

await navigator.share({

title:"Dios Te Ama",

text:
"Quiero compartir contigo este mensaje de esperanza.",

url:
window.location.href

});

}else{

navigator.clipboard.writeText(
window.location.href
);

alert(
"Enlace copiado."
);

}

}catch(err){

console.log(err);

}

}
);

}

// --------------------------
// REVEAL SCROLL
// --------------------------

const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(

entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"visible"
);

}

});

},

{
threshold:0.15
}

);

reveals.forEach(el=>{

observer.observe(el);

});

// --------------------------
// PARTÍCULAS
// --------------------------

const particles =
document.getElementById("particles");

for(let i=0;i<50;i++){

const particle =
document.createElement("span");

particle.classList.add(
"particle"
);

particle.style.left =
Math.random()*100+"%";

particle.style.width =
2+Math.random()*5+"px";

particle.style.height =
particle.style.width;

particle.style.opacity =
Math.random();

particle.style.animationDuration =
8+Math.random()*12+"s";

particle.style.animationDelay =
Math.random()*5+"s";

particles.appendChild(
particle
);

}

// --------------------------
// EFECTO SUAVE
// --------------------------

document.addEventListener(
"mousemove",
e=>{

const x =
e.clientX /
window.innerWidth;

const y =
e.clientY /
window.innerHeight;

document.body.style.backgroundPosition =
`${x*20}px ${y*20}px`;

}
);

// ==========================
// FIN
// ==========================