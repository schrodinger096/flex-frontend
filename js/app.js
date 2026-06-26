
// =====================
// STICKMAN LOGIC
// =====================
function initStickman() {
    const container = document.getElementById("stickman-container");
    if (!container) return;

    container.innerHTML = `
        <svg class="stickman" viewBox="0 0 100 100">
            <!-- Head -->
            <circle cx="50" cy="30" r="12" />
            <!-- Eyes -->
            <g class="eyes">
                <line class="eye-open" x1="45" y1="28" x2="45" y2="28" style="stroke-width:3" />
                <line class="eye-open" x1="55" y1="28" x2="55" y2="28" style="stroke-width:3" />
                <path class="eye-closed" d="M 43 30 Q 45 28 47 30" />
                <path class="eye-closed" d="M 53 30 Q 55 28 57 30" />
            </g>
            <!-- Mouth -->
            <path class="mouth" d="M 45 36 Q 50 38 55 36" />
            <!-- Body -->
            <line x1="50" y1="42" x2="50" y2="70" />
            <!-- Arms -->
            <line class="left-arm" x1="50" y1="50" x2="30" y2="60" />
            <line class="right-arm" x1="50" y1="50" x2="70" y2="60" />
            <!-- Thumbs Up Hand (Hidden) -->
            <g class="thumbs-up-hand">
                <path d="M 70 45 Q 75 40 80 45 L 80 55 Q 75 60 70 55 Z" />
                <path d="M 75 40 L 75 35 Q 75 30 78 35 L 78 40" />
            </g>
            <!-- Legs -->
            <line x1="50" y1="70" x2="35" y2="90" />
            <line x1="50" y1="70" x2="65" y2="90" />
        </svg>
    `;

    // Drop in effect
    setTimeout(() => container.classList.add("visible"), 100);

    const passwordInput = document.getElementById("password");
    if (passwordInput) {
        let typingTimer;
        passwordInput.addEventListener("input", () => {
            container.classList.add("eyes-closing");
            clearTimeout(typingTimer);
            typingTimer = setTimeout(() => {
                container.classList.remove("eyes-closing");
            }, 700);
        });

        passwordInput.addEventListener("focus", () => {
            container.classList.add("eyes-closing");
        });

        passwordInput.addEventListener("blur", () => {
            container.classList.remove("eyes-closing");
        });
    }
}

function triggerStickmanSuccess() {
    const container = document.getElementById("stickman-container");
    if (!container) return;
    container.classList.remove("eyes-closing", "laughing");
    container.classList.add("success");
}

function triggerStickmanError() {
    const container = document.getElementById("stickman-container");
    if (!container) return;
    container.classList.add("laughing", "error-shake");
    setTimeout(() => {
        container.classList.remove("laughing", "error-shake");
    }, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
    initSkeleton();
    initStickman();
    initCursor();
    initScrollReveal();
});

// =====================
// SCROLL REVEAL LOGIC
// =====================
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Once it reveals, we can stop observing it
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// =====================
// SKELETON LOGIC
// =====================
function initSkeleton() {
    const overlay = document.createElement("div");
    overlay.className = "skeleton-overlay";
    
    // Determine page type for different skeleton layouts
    const path = window.location.pathname;
    let innerContent = '';
    
    if (path.includes("login.html") || path.includes("signup.html") || path.includes("forgot.html") || path.includes("reset.html")) {
        innerContent = `
            <div class="skeleton skeleton-form"></div>
        `;
    } else if (path.includes("dashboard.html") || path.includes("admin-dashboard.html") || path.includes("admin-search.html") || path.includes("myads.html")) {
        innerContent = `
            <div class="skeleton-nav">
                <div class="skeleton" style="width: 150px; height: 30px;"></div>
                <div class="skeleton" style="width: 200px; height: 30px;"></div>
            </div>
            <div class="skeleton-cards">
                <div class="skeleton skeleton-card"></div>
                <div class="skeleton skeleton-card"></div>
                <div class="skeleton skeleton-card"></div>
            </div>
        `;
    } else {
        // Default (Index/Landing)
        innerContent = `
            <div class="skeleton-nav">
                <div class="skeleton" style="width: 120px; height: 30px;"></div>
                <div class="skeleton" style="width: 250px; height: 30px;"></div>
            </div>
            <div class="skeleton skeleton-hero"></div>
            <div class="skeleton-cards">
                <div class="skeleton skeleton-card"></div>
                <div class="skeleton skeleton-card"></div>
            </div>
        `;
    }
    
    overlay.innerHTML = innerContent;
    document.body.appendChild(overlay);
    
    // Fade out after delay
    setTimeout(() => {
        overlay.classList.add("hidden");
        setTimeout(() => overlay.remove(), 500);
    }, 800);
}

// =====================
// CUSTOM CURSOR LOGIC
// =====================
function initCursor() {
    const dot = document.createElement("div");
    const outline = document.createElement("div");
    dot.className = "cursor-dot";
    outline.className = "cursor-outline";
    document.body.appendChild(dot);
    document.body.appendChild(outline);

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        dot.style.transform = `translate(${posX}px, ${posY}px)`;
        
        // Slight delay for the outline to create a trailing effect
        outline.animate({
            transform: `translate(${posX - 15}px, ${posY - 15}px)`
        }, { duration: 500, fill: "forwards" });
    });

    // Click animation
    window.addEventListener("mousedown", () => document.body.classList.add("cursor-clicking"));
    window.addEventListener("mouseup", () => document.body.classList.remove("cursor-clicking"));


    // Hover effect for interactive elements
    const updateInteractiveListeners = () => {
        const interactive = document.querySelectorAll("a, button, input, .toggle-password, [onclick]");
        interactive.forEach(el => {
            el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
        });
    };

    updateInteractiveListeners();
    
    // Also watch for DOM changes to re-apply hover listeners to dynamic elements
    const observer = new MutationObserver(updateInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });
}

const BASE = "http://localhost:8086";
// =====================
// TOAST
// =====================
function showToast(message){

    const toast = document.getElementById("toast");

    toast.innerText = message;

    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    },3000);
}

// =====================
// PASSWORD HELPERS
// =====================
function togglePassword(inputId, el) {
    const input = document.getElementById(inputId);
    const svg = el.querySelector("svg");
    const container = document.getElementById("stickman-container");
    
    if (input.type === "password") {
        // "DECRYPT" effect
        const originalValue = input.value;
        input.type = "text";
        svg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        
        // Stickman opens eyes to see the "decrypted" password
        if (container) container.classList.remove("eyes-closing");

        // Scramble animation
        if (originalValue.length > 0) {
            let iteration = 0;
            const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
            const interval = setInterval(() => {
                input.value = originalValue
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) return originalValue[index];
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join("");
                
                if (iteration >= originalValue.length) clearInterval(interval);
                iteration += 1 / 3;
            }, 300); // Slower for "wow" effect
        }
    } else {
        // "ENCRYPT" (Obscure)
        input.type = "password";
        svg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        
        // Stickman closes eyes again
        if (container) container.classList.add("eyes-closing");
    }
}

function validatePassword() {
    const p = document.getElementById("password").value;
    const box = document.querySelector(".validation-box");
    
    if (p.length === 0) {
        if (box) box.style.display = "none";
        return false;
    }

    const lengthValid = p.length >= 8;
    const capValid = /[A-Z]/.test(p);
    const specValid = /[@$!%*?&]/.test(p);

    const allValid = lengthValid && capValid && specValid;

    if (box) {
        box.style.display = allValid ? "none" : "block";
    }

    updateCriteria("v-length", lengthValid);
    updateCriteria("v-cap", capValid);
    updateCriteria("v-spec", specValid);

    return allValid;
}

function updateCriteria(id, isValid) {
    const el = document.getElementById(id);
    if (!el) return;
    if (isValid) {
        el.classList.add("valid");
        el.classList.remove("invalid");
        el.innerText = "✓ " + el.innerText.substring(2);
    } else {
        el.classList.remove("valid");
        el.innerText = "○ " + el.innerText.substring(2);
    }
}

// =====================
// JWT
// =====================
function parseJwt(token) {

    try{
        return JSON.parse(atob(token.split('.')[1]));
    }catch(e){
        return {};
    }
}

// =====================
// LOGIN
// =====================
async function login(){

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const response = await fetch(`${BASE}/auth/login`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email,
            password
        })
    });

    const token = await response.text();

    if(!response.ok){

        showToast(token);
        triggerStickmanError();

        return;
    }

    localStorage.setItem("token",token);

    localStorage.setItem("email",email);

    showToast("Login Successful");
    triggerStickmanSuccess();

    const decoded = parseJwt(token);

    const role = (decoded.role || "").toUpperCase().trim();

    setTimeout(() => {

        if(role === "ADMIN"){
            window.location.href = "admin-dashboard.html";
        }else{
            window.location.href = "dashboard.html";
        }

    },1500);
}

// =====================
// SIGNUP
// =====================
function signup(){

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;
    
    const confirmPassword = document.getElementById("confirm-password").value;

    if(!validatePassword()){
        showToast("Password does not meet requirements");
        return;
    }

    if(password !== confirmPassword){
        showToast("Passwords do not match");
        return;
    }

    fetch(`${BASE}/auth/signup`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email,
            password
        })
    })
    .then(async res => {

        const msg = await res.text();

        if(res.status === 409){

            showToast("Email already exists");
            triggerStickmanError();

            return;
        }

        if(!res.ok){

            showToast(msg);
            triggerStickmanError();

            return;
        }

        showToast("Signup Successful");
        triggerStickmanSuccess();

        setTimeout(() => {
            window.location.href = "login.html";
        },1500);

    });
}

// =====================
// FORGOT PASSWORD
// =====================
function forgot() {

    const email = document
        .getElementById("email")
        .value
        .trim()
        .toLowerCase();

    fetch(`${BASE}/auth/forgot`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email
        })
    })
    .then(async (res) => {

        const msg = await res.text();

        if (!res.ok) {

            showToast(msg || "Reset Failed");

            return;
        }

        showToast("Reset Link Sent");
    })
    .catch((err) => {

        console.error(err);

        showToast("Failed");
    });
}

// =====================
// RESET PASSWORD
// =====================
function resetPassword(){

    const token = new URLSearchParams(window.location.search).get("token");

    const newPassword = document.getElementById("password").value;

    fetch(`${BASE}/auth/reset`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            token,
            newPassword
        })
    })
    .then(() => {

        showToast("Password Updated");

        setTimeout(() => {
            window.location.href = "login.html";
        },1500);

    });
}

// =====================
// LOGOUT
// =====================
function logout(){

    localStorage.clear();

    window.location.href = "index.html";
}

// =====================
// LOAD ADS
// =====================
function loadAds(){

    const emailVal = localStorage.getItem("email");

    fetch(`${BASE}/ads/my?email=${emailVal}`,{
        headers:{
            "Authorization":"Bearer " + localStorage.getItem("token")
        }
    })
    .then(r => r.json())
    .then(data => {

        const div = document.getElementById("ads");

        div.innerHTML = "";

        data.forEach(ad => {

            let preview = "";

            // IMAGE
            if(ad.fileUrl){

                const fileUrl = `${BASE}/${ad.fileUrl}`;

                if(
                    ad.fileUrl.endsWith(".png") ||
                    ad.fileUrl.endsWith(".jpg") ||
                    ad.fileUrl.endsWith(".jpeg") ||
                    ad.fileUrl.endsWith(".webp")
                ){

                    preview = `
                        <img 
                            src="${fileUrl}"
                            style="
                                width:100%;
                                max-height:300px;
                                object-fit:cover;
                                border-radius:12px;
                                margin-top:15px;
                            "
                        >
                    `;
                }

                // VIDEO
                else if(
                    ad.fileUrl.endsWith(".mp4") ||
                    ad.fileUrl.endsWith(".webm") ||
                    ad.fileUrl.endsWith(".mov")
                ){

                    preview = `
                        <video
                            controls
                            style="
                                width:100%;
                                border-radius:12px;
                                margin-top:15px;
                            "
                        >
                            <source src="${fileUrl}">
                        </video>
                    `;
                }
            }

            div.innerHTML += `
            
            <div class="ad-card">

                <h2>${ad.name}</h2>

                <p>
                    Payment Status:
                    <b>${ad.paymentStatus}</b>
                </p>

                <p>
                    Duration:
                    ${ad.duration} Seconds
                </p>

                <p>
                    Days:
                    ${ad.days}
                </p>

                ${preview}

                <button
                    onclick="deleteAd(${ad.id})"
                    style="
                        margin-top:15px;
                        background:#111111;
                        color:#D8D1B4;
                        border:none;
                        padding:10px 20px;
                        border-radius:8px;
                        cursor:pointer;
                    "
                >
                    Delete
                </button>

            </div>
            `;
        });

    });
}

// =====================
// DELETE AD
// =====================
function deleteAd(id){

    if(!confirm("Delete this ad?")){
        return;
    }

    fetch(`${BASE}/ads/${id}`,{
        method:"DELETE",
        headers:{
            "Authorization":"Bearer " + localStorage.getItem("token")
        }
    })
    .then(() => {

        showToast("Ad Deleted");

        loadAds();

    })
    .catch(() => {

        showToast("Delete Failed");

    });
}

// =====================
// CREATE AD + PAYMENT
// =====================

let isCreatingAd = false;

function createAd() {

    if (isCreatingAd) return;

    isCreatingAd = true;

    const btn = document.getElementById("uploadBtn");

    if (btn) {
        btn.disabled = true;
        btn.innerText = "Processing...";
    }

    const emailVal = localStorage.getItem("email");

    fetch(`${BASE}/ads/create?email=${emailVal}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            duration: parseInt(document.getElementById("duration").value),
            days: parseInt(document.getElementById("days").value),
            places: document.getElementById("places").value.split(",")
        })
    })
    .then(r => {

        if (!r.ok) {
            return r.text().then(t => {
                throw new Error(t);
            });
        }

        return r.json();
    })
    .then(ad => {

        fetch(`${BASE}/payment/create?adId=${ad.id}`, {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        })
        .then(r => r.text())
        .then(orderText => {

            const order = JSON.parse(orderText);

            const options = {

                key: "rzp_live_SoV4tm42C3kWRj",

                amount: order.amount,

                order_id: order.id,

                handler: function (response) {

                    fetch(
                        `${BASE}/payment/verify?orderId=${response.razorpay_order_id}&paymentId=${response.razorpay_payment_id}&signature=${response.razorpay_signature}&adId=${ad.id}`,
                        {
                            method: "POST",
                            headers: {
                                "Authorization": "Bearer " + localStorage.getItem("token")
                            }
                        }
                    )
                    .then(() => {

                        uploadFile(ad.id);

                        isCreatingAd = false;

                        if (btn) {
                            btn.disabled = false;
                            btn.innerText = "Proceed To Payment";
                        }

                    })
                    .catch(err => {

                        console.error(err);

                        isCreatingAd = false;

                        if (btn) {
                            btn.disabled = false;
                            btn.innerText = "Proceed To Payment";
                        }

                        showToast("Payment verification failed");
                    });
                }
            };

            const rzp = new Razorpay(options);

            rzp.open();

            rzp.on('payment.failed', function () {

                isCreatingAd = false;

                if (btn) {
                    btn.disabled = false;
                    btn.innerText = "Proceed To Payment";
                }

                showToast("Payment Failed");
            });

        });

    })
    .catch(err => {

        console.error(err);

        isCreatingAd = false;

        if (btn) {
            btn.disabled = false;
            btn.innerText = "Proceed To Payment";
        }

        showToast(err.message);
    });
}

// =====================
// FILE UPLOAD
// =====================
function uploadFile(adId) {

    const fileInput = document.getElementById("file");

    if (!fileInput.files[0]) {

        showToast("Please select a file");

        return;
    }

    const form = new FormData();

    form.append("file", fileInput.files[0]);

    fetch(`${BASE}/ads/upload-after-payment?adId=${adId}`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: form
    })
    .then(r => {

        if(!r.ok){
            throw new Error("Upload failed");
        }

        return r.text();
    })
    .then(() => {

        showToast("Ad Uploaded Successfully");

        setTimeout(() => {
            window.location.href = "myads.html";
        },1500);

    })
    .catch(err => {

        console.error(err);

        showToast("Upload failed");
    });
}
