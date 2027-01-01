const header = document.querySelector("header");
const nav = header.querySelector("ul");
const navLinks = nav.querySelectorAll("a");
const hero = document.querySelector("main > section:first-child");
const input = hero.querySelector("input");
const searchBtn = hero.querySelector("button");

// Hamburger button
const menuBtn = document.createElement("button");
menuBtn.className = "menu-btn";
menuBtn.type = "button";
menuBtn.textContent = "☰";
menuBtn.setAttribute("aria-label", "Open menu");
menuBtn.setAttribute("aria-expanded", "false");

header.prepend(menuBtn);

// Dropdown menu
const menu = document.createElement("div");
menu.className = "menu-panel";
menu.hidden = true;

[
    ["Home", "#top"],
    ["Restaurants", ".restaurants"],
    ["Grocery stores", ".grocerystore"],
    ["Alcohol", ".alcohol"]
].forEach(([label, target]) => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = target === "#top" ? "#top" : `#${label.replaceAll(" ", "-")}`;

    if (target !== "#top") {
        const section = document.querySelector(target);
        section.id = label.replaceAll(" ", "-");
    }

    link.addEventListener("click", () => {
        menu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
    });

    menu.appendChild(link);
});

document.body.id = "top";
header.appendChild(menu);

menuBtn.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    menuBtn.setAttribute("aria-expanded", String(!menu.hidden));
});

document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !menuBtn.contains(event.target)) {
        menu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        menu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

// Home and About in dropdown
navLinks[0].href = "#top";
navLinks[1].href = ".restaurants"; // Updated below
navLinks[1].href = "#Restaurants";

navLinks[0].parentElement.style.display = "none";
navLinks[1].parentElement.style.display = "none";

// Get a ride
const rideLink = document.createElement("a");
rideLink.className = "ride-link";
rideLink.href = "https://www.uber.com/";
rideLink.textContent = "Get a ride ↗";
header.insertBefore(rideLink, nav);

// Search button
searchBtn.textContent = "→";
searchBtn.setAttribute("aria-label", "Search");

// Search feedback
const message = document.createElement("div");
message.className = "search-message";
message.setAttribute("role", "status");
hero.appendChild(message);

function searchAddress() {
    const address = input.value.trim();

    if (!address) {
        message.textContent = "Please enter your address.";
        input.focus();
        return;
    }

    message.textContent = `Address entered: ${address}`;
}

searchBtn.addEventListener("click", searchAddress);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchAddress();
    }
});

// Current location
const locationBtn = document.createElement("button");
locationBtn.className = "location-btn";
locationBtn.type = "button";
locationBtn.textContent = "➤ Current location";

hero.appendChild(locationBtn);

locationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        message.textContent = "Location is unavailable in this browser.";
        return;
    }

    message.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude.toFixed(5);
            const lng = position.coords.longitude.toFixed(5);

            input.value = `${lat}, ${lng}`;
            message.textContent = "Location received.";
        },
        () => {
            message.textContent = "Location unavailable. Enter your address manually.";
        }
    );
});

// Account box
const account = document.createElement("div");
account.className = "account-box";

const accountText = document.createElement("span");
accountText.textContent = "Already have an account?";

account.appendChild(accountText);

[navLinks[2], navLinks[3]].forEach((link) => {
    const copy = link.cloneNode(true);
    account.appendChild(copy);
});

hero.appendChild(account);