const BASE = "https://flex-backend-production-05b2.up.railway.app";
const token = localStorage.getItem("token");

// ✅ Decode JWT
function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
        return {};
    }
}

// ✅ Check Admin Access
if (token) {
    const decoded = parseJwt(token);
    if (decoded.role !== "ADMIN") {
        showToast("Access Denied");
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    }
} else {
    window.location.href = "login.html";
}

// ✅ Logout
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// ✅ Search Ads
async function searchAds() {
    const cityInput = document.getElementById("city");
    const city = cityInput.value.trim();
    
    if (!city) {
        showToast("Please enter a city name");
        return;
    }

    const resultsContainer = document.getElementById("results");
    resultsContainer.innerHTML = "<h3>Searching...</h3>";

    try {
        const response = await fetch(
            `${BASE}/admin/search?city=${city}`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            showToast("Failed to fetch ads");
            resultsContainer.innerHTML = "";
            return;
        }

        const ads = await response.json();
        let output = "";

        if (ads.length === 0) {
            output = "<h3>No Ads Found in " + city + "</h3>";
        }

        ads.forEach(ad => {
            let filePreview = "";
            if (ad.fileUrl) {
                const fullUrl = `${BASE}/${ad.fileUrl}`;
                if (ad.fileUrl.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
                    filePreview = `<img src="${fullUrl}" style="width:100%; border-radius:12px; margin-top:15px; max-height:200px; object-fit:cover;">`;
                } else if (ad.fileUrl.match(/\.(mp4|webm|mov)$/i)) {
                    filePreview = `<video controls style="width:100%; border-radius:12px; margin-top:15px; max-height:200px;"><source src="${fullUrl}"></video>`;
                } else {
                    filePreview = `<p style="margin-top:10px;"><b>File:</b> <a href="${fullUrl}" target="_blank">View File</a></p>`;
                }
            } else {
                filePreview = `<p style="margin-top:10px; color:#888;">No Creative Uploaded</p>`;
            }

            output += `
            <div class="card" style="text-align:left; width:100%; max-width:400px;">
                <h3 style="margin-bottom:10px;">${ad.name}</h3>
                <p><b>User:</b> ${ad.user.email}</p>
                <p><b>Places:</b> ${ad.places.map(p => p.name).join(", ")}</p>
                <p><b>Duration:</b> ${ad.duration}s | <b>Days:</b> ${ad.days}</p>
                <p><b>Amount:</b> ₹${ad.amount}</p>
                <p><b>Status:</b> <span style="color:${ad.paymentStatus === 'PAID' ? '#2e7d32' : '#c62828'}; font-weight:600;">${ad.paymentStatus}</span></p>
                ${filePreview}
            </div>
            `;
        });

        resultsContainer.innerHTML = output;

    } catch (err) {
        console.error(err);
        showToast("Something went wrong");
        resultsContainer.innerHTML = "";
    }
}