window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});

/* MENU */

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

/* PARTICLES */

particlesJS("particles-js",{

particles:{

number:{
value:70
},

color:{
value:"#00ff9f"
},

shape:{
type:"circle"
},

opacity:{
value:0.3
},

size:{
value:3
},

line_linked:{
enable:true,
distance:150,
color:"#00ff9f",
opacity:0.2,
width:1
},

move:{
enable:true,
speed:2
}

}

});

/* SCROLL NAVBAR */

window.addEventListener("scroll",()=>{

const navbar = document.querySelector(".navbar");

navbar.classList.toggle("scrolling",
window.scrollY > 50);

});