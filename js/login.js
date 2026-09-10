import { UserVerification } from "./userVerification.js";

let login = document.getElementById("login");
const emailInput = document.getElementById("email");
const emailHint  = document.getElementById("email-hint");
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");


let check=new UserVerification();
let checkDone=await check.verifyToken();

if(checkDone){
    window.location.href="./html/home.html"
}

// Password visibility toggle
togglePassword.addEventListener("click", function() {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    
    // Toggle eye icon
    const eyeIcon = this.querySelector(".eye-icon");
    eyeIcon.classList.toggle("showing");
});

login.addEventListener("click",async(e)=>{
    e.preventDefault();

    const userEmail=document.getElementById("email").value;

    if(userEmail.match(/^[a-zA-Z]+\d{0,7}@gmail\.com$/)){

        emailHint.classList.remove("error");

        // Disable button and show loading animation
        login.disabled = true;
        login.classList.add("loading");

        try{

            const userPass=document.getElementById("password").value;

            let data=await fetch("https://backend-codetree.onrender.com/login",{
                method:"post",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({userEmail,userPass})
            })

            let res=await data.json()

            if(!data.ok){
                let error = new Error(res.notFound || res.PasswordError || res.emailFormat || "Login failed")
                error.status = data.status
                throw error
            }

            let sessioId=new UserVerification(res.user);
            sessioId.setToken();

            document.getElementById("email").value ="";
            document.getElementById("password").value="";
            
            window.location.href="./home.html";
        }catch(err){
            // Re-enable button and remove loading animation on error
            login.disabled = false;
            login.classList.remove("loading");

            if(err.status==401){
                alert(err.message || "Unauthorized: Invalid email or password")
            }else if(err.status==400){
                alert("Please follow the email format shown below the field: Format: letters, optionally followed by up to 7 digits, ending in @gmail.com")
            }else{
                alert(err.message || "An error occurred. Please try again later.")
            }
        }
    }else{
        if (!emailHint.classList.contains("error")) {
            emailHint.classList.add("error");
            emailInput.focus();
        } else {
            alert("Please follow the email format shown below the field: Format: letters, optionally followed by up to 7 digits, ending in @gmail.com");
        }
    }
})
