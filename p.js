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