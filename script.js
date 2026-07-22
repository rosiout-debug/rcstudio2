document.addEventListener('DOMContentLoaded', () => {
  console.log('RCStudio inicializado');
});

// LOADING

window.addEventListener("load",()=>{


gsap.to(".loader",{

opacity:0,

duration:1,

delay:.5,

onComplete(){

document.querySelector(".loader").style.display="none";

}

})


})





// HERO ANIMATION


gsap.from(".hero-content>*",{

y:50,

opacity:0,

duration:1,

stagger:.15,

delay:1

})




// CURSOR


const cursor=document.querySelector(".cursor");


document.addEventListener("mousemove",(e)=>{


cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";


})
// Contadores

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=parseFloat(counter.dataset.target);

let current=0;

const increment=target/80;

const update=()=>{

current+=increment;

if(current<target){

counter.innerHTML=target===4.9
? current.toFixed(1)
: Math.floor(current);

requestAnimationFrame(update);

}else{

counter.innerHTML=target===4.9
? "4.9★"
: target+"+";

}

};

update();

observer.unobserve(counter);

}

});

});

counters.forEach(counter=>observer.observe(counter));

/*==========================================
RESULTADOS
==========================================*/

const resultCards = document.querySelectorAll(".result-card");

const resultObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            const bars = entry.target.querySelectorAll(".progress span");

            bars.forEach(bar=>{

                const value = bar.dataset.value;

                setTimeout(()=>{

                    bar.style.width = value + "%";

                },300);

            });

        }

    });

},{
    threshold:0.3
});

resultCards.forEach(card=>{

    resultObserver.observe(card);

});

//==============================
// FAQ
//==============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

const question = item.querySelector(".faq-question");

question.addEventListener("click", () => {

faqItems.forEach(faq => {

if(faq !== item){

faq.classList.remove("active");

}

});

item.classList.toggle("active");

});

});

gsap.from(".final-cta .section-tag",{

opacity:0,
y:40,
duration:1

});

gsap.from(".final-cta h2",{

opacity:0,
y:60,
duration:1,
delay:.2

});

gsap.from(".final-cta p",{

opacity:0,
y:60,
duration:1,
delay:.4

});

gsap.from(".cta-buttons",{

opacity:0,
y:60,
duration:1,
delay:.6

});

//====================================
// NAVBAR SCROLL
//====================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

//==============================
// REVEAL ON SCROLL
//==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.15
});

revealElements.forEach(el=>{

    revealObserver.observe(el);

});