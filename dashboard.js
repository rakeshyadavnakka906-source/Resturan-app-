// Check login
const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "index.html";
}

// Logout
function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// Get Location
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
} else {
    document.getElementById("location-info").innerText =
        "Geolocation not supported.";
}

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    document.getElementById("location-info").innerText =
        `Your Location: Latitude ${lat}, Longitude ${lon}`;

    showRestaurants();
}

// Demo restaurants
function showRestaurants() {
    const restaurants = [
        "Paradise Biryani",
        "Domino's Pizza",
        "KFC",
        "Burger King",
        "Subway"
    ];

    const container = document.getElementById("restaurant-list");

    restaurants.forEach(name => {
        const div = document.createElement("div");
        div.className = "restaurant-card";
        div.innerText = name;
        container.appendChild(div);
    });
}