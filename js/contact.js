import { UserVerification } from "./userVerification.js";

const submit = document.getElementById("submit");
const otpOverlay = document.getElementById("otpOverlay");
const otpClose = document.getElementById("otpClose");
const otpEmailDisplay = document.getElementById("otpEmailDisplay");
const otpInput = document.getElementById("otpInput");
const otpVerifyBtn = document.getElementById("otpVerifyBtn");
const otpResendBtn = document.getElementById("otpResendBtn");

let check=new UserVerification();
let checkDone=await check.verifyToken();

if(checkDone==false){
    window.location.href="./login.html"
}


let currentFormData = {};

// Handle form submission - show OTP popup
submit.addEventListener("click", async (e) => {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let name = document.getElementById("name").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    // Validate inputs
    if (!name || !email || !message) {
        alert("Please fill in all required fields");
        return;
    }

    if (!email.match(/^[a-zA-Z]+\d{0,7}@gmail\.com$/)) {
        alert("Email format is incorrect");
        return;
    }

    try {
        // Store form data for later use
        currentFormData = { name, email, subject, message };

        // Get token from cookie
        let token = document.cookie.split("=")[1];

        // Send OTP request to backend
        let response = await fetch("https://backend-codetree.onrender.com/otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ name, email, subject, message })
        });

        if (response.ok) {
            // Show OTP popup
            otpEmailDisplay.textContent = email;
            otpOverlay.classList.add("active");
            otpInput.value = "";
            setTimeout(() => {
                otpInput.focus();
            }, 300);
        } else {
            alert("Failed to send OTP. Please try again.");
        }
    } catch (err) {
        console.log(err);
        alert("An error occurred while sending OTP. Please try again.");
    }
});

// Close OTP popup
otpClose.addEventListener("click", () => {
    otpOverlay.classList.remove("active");
    otpInput.value = "";
});

// Close popup when clicking outside
otpOverlay.addEventListener("click", (e) => {
    if (e.target === otpOverlay) {
        otpOverlay.classList.remove("active");
        otpInput.value = "";
    }
});

// Only allow numbers in OTP input
otpInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
});

// Handle OTP verification
otpVerifyBtn.addEventListener("click", async () => {
    const otpValue = otpInput.value.trim();

    if (otpValue.length !== 6) {
        alert("Please enter a 6-digit OTP");
        return;
    }

    try {
        otpVerifyBtn.disabled = true;
        otpVerifyBtn.textContent = "Verifying...";

        // Get token from cookie
        let token = document.cookie.split("=")[1];

        // Send OTP verification request
        let response = await fetch("https://backend-codetree.onrender.com/verify-otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                email: currentFormData.email,
                otp: otpValue,
                ...currentFormData
            })
        });

        if (response.ok) {
            alert("Email verified successfully! Your message has been sent.");
            otpOverlay.classList.remove("active");
            
            // Reset form
            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("subject").selectedIndex = 0;
            document.getElementById("message").value = "";
            otpInput.value = "";
        } else {
            const errorData = await response.json().catch(() => ({ message: "Invalid OTP" }));
            alert(errorData.message || "Invalid OTP. Please try again.");
            otpInput.value = "";
            otpInput.focus();
        }
    } catch (err) {
        alert("Verification failed. Please try again.");
        otpInput.value = "";
        otpInput.focus();
    } finally {
        otpVerifyBtn.disabled = false;
        otpVerifyBtn.textContent = "Verify & Send";
    }
});

// Handle OTP resend
otpResendBtn.addEventListener("click", async () => {
    try {
        otpResendBtn.disabled = true;
        const originalText = otpResendBtn.textContent;
        otpResendBtn.textContent = "Sending...";

        // Get token from cookie
        let token = document.cookie.split("=")[1];

        // Resend OTP request
        let response = await fetch("https://backend-codetree.onrender.com/otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(currentFormData)
        });

        if (response.ok) {
            alert("OTP has been resent to your email.");
            otpInput.value = "";
            otpInput.focus();
            
            // Re-enable button after 30 seconds
            let countdown = 30;
            const interval = setInterval(() => {
                countdown--;
                otpResendBtn.textContent = `Resend OTP (${countdown}s)`;
                if (countdown <= 0) {
                    clearInterval(interval);
                    otpResendBtn.textContent = originalText;
                    otpResendBtn.disabled = false;
                }
            }, 1000);
        } else {
            alert("Failed to resend OTP. Please try again.");
            otpResendBtn.disabled = false;
            otpResendBtn.textContent = originalText;
        }
    } catch (err) {
        console.log(err);
        alert("An error occurred. Please try again.");
        otpResendBtn.disabled = false;
        otpResendBtn.textContent = "Resend OTP";
    }
});

// Allow Enter key to submit OTP
otpInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && otpInput.value.length === 6) {
        otpVerifyBtn.click();
    }
});

// Close popup with Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && otpOverlay.classList.contains("active")) {
        otpOverlay.classList.remove("active");
        otpInput.value = "";
    }
});
