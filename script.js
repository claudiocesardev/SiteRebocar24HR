gsap.registerPlugin(ScrollTrigger)

gsap.from(".titulo",{y:100,opacity:0,duration:1})
gsap.from(".subtitulo",{y:50,opacity:0,delay:0.3})

gsap.to(".card",{
scrollTrigger:{
trigger:".servicos",
start:"top 80%"
},
opacity:1,
y:0,
stagger:0.2
})

gsap.from(".mapa",{
scrollTrigger:{
trigger:".mapa",
start:"top 80%"
},
opacity:0,
y:80
})

// ANIMAÇÃO LOGO SUAVE
gsap.to("#loader img",{
opacity:1,
scale:1,
duration:1.2,
ease:"power2.out"
})

gsap.to("#loader",{
opacity:0,
delay:2,
duration:1,
ease:"power2.out",
onComplete:()=>{
document.getElementById("loader").style.display="none"
}
})

// LOGO CINEMA
gsap.to(".logo-wrapper img",{
opacity:1,
scale:1,
duration:1.5,
ease:"power3.out"
})

// brilho passando
gsap.to(".shine",{
x:"250%",
duration:1.2,
delay:1,
ease:"power2.inOut"
})

// saída suave
gsap.to("#loader",{
opacity:0,
delay:2.5,
duration:1,
ease:"power2.out",
onComplete:()=>{
document.getElementById("loader").style.display="none"
}
})

// TIMELINE CINEMA
let tl = gsap.timeline()

// LOGO ENTRADA
tl.to(".logo-wrapper img",{
opacity:1,
scale:1,
duration:1.5,
ease:"power3.out"
})

// BRILHO
tl.to(".shine",{
x:"300%",
duration:1,
ease:"power2.inOut"
},"-=0.5")

// TEXTO APARECE
tl.to(".intro-text",{
opacity:1,
y:-10,
duration:1
})

// LEVE PULSO
tl.to(".logo-wrapper img",{
scale:1.05,
duration:0.6,
yoyo:true,
repeat:1
})

// SAÍDA CINEMATOGRÁFICA
tl.to("#loader",{
opacity:0,
duration:1.2,
delay:0.5,
ease:"power2.out",
onComplete:()=>{
document.getElementById("loader").style.display="none"
}
})