import { UserVerification } from "./userVerification.js";

const createAcc = document.getElementById("create_acc");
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

createAcc.addEventListener("click", async(event) => {
    event.preventDefault();

    let useremail = emailInput.value;

    if (useremail.match(/^[a-zA-Z]+\d{0,7}@gmail\.com$/)) {
        let username = document.getElementById("name").value;
        let userpass = document.getElementById("password").value;

        // Disable button and show loading animation
        createAcc.disabled = true;
        createAcc.classList.add("loading");

        emailHint.classList.remove("error");
       
        try{
                const info=await fetch("https://backend-codetree.onrender.com/sign_up",{
                method:"post",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({username,useremail,userpass})
            })

            const res = await info.json();

            if(!info.ok){
                const error=new Error("Something went wrong");
                error.status = info.status;
                throw error
            }

            let sessionId=new UserVerification(res.user);
            sessionId.setToken();

            

            emailInput.value=" ";
            document.getElementById("name").value = "";
            document.getElementById("password").value = "";

            window.location.href="./html/home.html";
        }catch(err){
            // Re-enable button and remove loading animation on error
            createAcc.disabled = false;
            createAcc.classList.remove("loading");

            if(err.status==409){
                alert("This email already exists")
            }
            else if(err.status==422){
                alert("Email format is not correct")
            }
            else{
                alert("Some error come")
            }
        }




    } else {
        // first time: just highlight the hint, no alert yet
        if (!emailHint.classList.contains("error")) {
            emailHint.classList.add("error");
            emailInput.focus();
        } else {
            // they already saw the hint and still got it wrong — now alert
            alert("Please follow the email format shown below the field: Format: letters, optionally followed by up to 7 digits, ending in @gmail.com");
        }
    }
});
