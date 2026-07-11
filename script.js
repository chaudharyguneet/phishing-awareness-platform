const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")){

        localStorage.setItem("theme","light");

    }else{

        localStorage.setItem("theme","dark");

    }

});

window.onload = () =>{

    if(localStorage.getItem("theme")=="light"){

        document.body.classList.add("light-theme");

    }

}
const button = document.getElementById("analyzeBtn");

button.addEventListener("click",checkURL);

function checkURL(){

    const url=document.getElementById("urlInput").value.trim();

    const result=document.getElementById("result");

    let warnings=[];

    if(url==""){

        result.innerHTML="❌ Please enter a URL.";

        return;

    }

    if(url.startsWith("http://")){

        warnings.push("Uses HTTP instead of HTTPS");

    }

    if(url.includes("@")){

        warnings.push("Contains @ symbol");

    }

    if(url.length>70){

        warnings.push("URL is unusually long");

    }

    const ip=/(\d{1,3}\.){3}\d{1,3}/;

    if(ip.test(url)){

        warnings.push("Uses an IP address instead of a domain");

    }

    if(warnings.length==0){

        result.innerHTML="✅ Low Risk (No common phishing indicators detected)";

    }

    else{

        result.innerHTML="<strong>⚠ Potential Risks:</strong><br><br>"+warnings.join("<br>");

    }

}
const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

let start=0;

const end=counter.dataset.target;

const speed=0;

const update=()=>{

start++;

counter.innerText=start;

if(start<end){

setTimeout(update,speed);

}

}

update();

});
const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
