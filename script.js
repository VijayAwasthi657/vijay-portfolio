// Dark / Light Mode

const themeBtn = document.getElementById("theme-btn");

if(themeBtn){

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");


        if(document.body.classList.contains("dark")){

            themeBtn.innerHTML = "☀️";

        }
        else{

            themeBtn.innerHTML = "🌙";

        }

    });

}



// Contact Form

const form = document.getElementById("contactForm");

const message = document.getElementById("msg");


if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();


        let name = document.getElementById("name").value;

        let email = document.getElementById("email").value;

        let userMessage = document.getElementById("message").value;



        if(name === "" || email === "" || userMessage === ""){


            message.style.color = "red";

            message.innerHTML = "Please fill all fields";

            return;

        }



        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



        if(!emailPattern.test(email)){


            message.style.color="red";

            message.innerHTML="Enter valid email address";

            return;

        }



        message.style.color="green";

        message.innerHTML="Message sent successfully!";


        form.reset();


    });

}




// Header Shadow on Scroll

window.addEventListener("scroll",()=>{


    const header = document.querySelector("header");


    if(header){

        if(window.scrollY > 50){

            header.style.boxShadow =
            "0 5px 15px rgba(0,0,0,0.2)";

        }

        else{

            header.style.boxShadow="none";

        }

    }


});




// Login System + Welcome Celebration

function login(){


    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;



    if(username === "" || password === ""){


        alert("Please enter username and password");

        return;

    }



    document.getElementById("loginScreen").style.display="none";



    let welcomeBox = document.getElementById("welcomeBox");


    welcomeBox.style.display="flex";



    welcomeBox.innerHTML =
    "<span>🏆 🎉 Welcome "+username+" 🎉 🏆</span>";




    // Confetti

    for(let i=0;i<100;i++){


        let confetti=document.createElement("div");


        confetti.className="confetti";


        confetti.style.left=Math.random()*100+"%";


        confetti.style.background =
        "hsl("+Math.random()*360+",100%,50%)";


        confetti.style.animationDuration =
        (Math.random()*2+2)+"s";


        welcomeBox.appendChild(confetti);


    }




    // 2 second celebration

    setTimeout(()=>{


        welcomeBox.style.display="none";


    },2000);



}




// Mobile Menu

const menuBtn = document.getElementById("menu-btn");

const navMenu = document.querySelector("nav ul");



if(menuBtn && navMenu){


    menuBtn.addEventListener("click",()=>{


        navMenu.classList.toggle("active");


    });


}
