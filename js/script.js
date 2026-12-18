// Shared JavaScript for the separate portfolio pages.

// Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-links");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after choosing a page.
  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal cards and sections as they enter the screen.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// Automatically display the current year in the footer.
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Click-to-flip hobby cards on the Home/About page.
document.querySelectorAll(".interest-flip-card").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Flip interest card");

  const flipCard = () => card.classList.toggle("is-flipped");
  card.addEventListener("click", flipCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipCard();
    }
  });
});

// Create the Leaflet map only on the Contact page.
function createContactMap() {
  const mapElement = document.getElementById("contact-map");

  if (!mapElement || typeof L === "undefined") return;

  // Initialize the map
  const map = L.map("contact-map").setView([8.369, 124.865], 14);

  // Add OpenStreetMap tiles
  
// STREET VIEW
const streetView = L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }
);

// SATELLITE VIEW
const satelliteView = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 19,
    attribution: "Tiles &copy; Esri — Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community"
  }
);

// Display street view by default
streetView.addTo(map);

// Add the map view switcher
L.control.layers(
  {
    "Street View": streetView,
    "Satellite View": satelliteView
  },
  null,
  {
    collapsed: false
  }
).addTo(map);


  // List of 15 locations
  const locations = [
    {
      name: "Home",
      lat: 8.366919881323911,
      lng: 124.86973757462906,
      image: "images/locations/home.jpg",
      description: "My home location."
    },
    {
      name: "Northern Bukidnon State College",
      lat: 8.36101439492575,
      lng: 124.86775643255302,
      image: "images/locations/nbsc.jpg",
      description: "My college, where I study Information Technology."
    },
    {
      name: "Jollibee Manolo Fortich",
      lat: 8.367431733606853,
      lng: 124.86533208969597,
      image: "images/locations/jollibee.jpg",
      description: "Jollibee in Manolo Fortich."
    },
    {
      name: "Seventh-Day Adventist Church",
      lat: 8.366871500337313,
      lng: 124.86812400057043,
      image: "images/locations/church.jpg",
      description: "Seventh-Day Adventist Church, Manolo Fortich."
    },
    {
      name: "Prince HyperMart",
      lat: 8.367362375105118,
      lng: 124.86713731427572,
      image: "images/locations/prince.jpg",
      description: "Prince HyperMart, Manolo Fortich."
    },
    {
      name: "Mr. DIY Manolo Fortich",
      lat: 8.3675023444487,
      lng: 124.86602390967415,
      image: "images/locations/mrdiy.jpg",
      description: "Mr. DIY in Manolo Fortich."
    },
    {
      name: "Watsons Manolo Fortich",
      lat: 8.367518822315068,
      lng: 124.86575002481439,
      image: "images/locations/watsons.jpg",
      description: "Watsons in Manolo Fortich."
    },
    {
      name: "Manolo Fortich Gymnasium",
      lat: 8.36843242738235,
      lng: 124.86670492069591,
      image: "images/locations/gymnasium.jpg",
      description: "Manolo Fortich Gymnasium."
    },
    {
      name: "Manolo Fortich Centennial Plaza",
      lat: 8.368029635838065,
      lng: 124.86632000143354,
      image: "images/locations/plaza.jpg",
      description: "Centennial Plaza, Manolo Fortich."
    },
    {
      name: "Manolo Fortich National High School",
      lat: 8.368166399925059,
      lng: 124.8626388906841,
      image: "images/locations/high-school.jpg",
      description: "Manolo Fortich National High School."
    },
    {
      name: "Manolo Fortich Central Elementary School",
      lat: 8.368131483307232,
      lng: 124.86434020133716,
      image: "images/locations/elementary.jpg",
      description: "Manolo Fortich Central Elementary School."
    },
    {
      name: "Manolo Fortich Police Station",
      lat: 8.369482242711513,
      lng: 124.86805576465524,
      image: "images/locations/police.jpg",
      description: "Manolo Fortich Police Station."
    },
    {
      name: "Manolo Fortich Fire Station",
      lat: 8.369334746758186,
      lng: 124.86784830104148,
      image: "images/locations/fire-station.jpg",
      description: "Manolo Fortich Fire Station."
    },
    {
      name: "Villatuna Manolo Fortich",
      lat: 8.368688327508602,
      lng: 124.86762740096223,
      image: "images/locations/villatuna.jpg",
      description: "Villatuna, Manolo Fortich."
    },
    {
      name: "Colours and Creations",
      lat: 8.365448609325773,
      lng: 124.8645969445609,
      image: "images/locations/colours.jpg",
      description: "Colours and Creations."
    }
  ];

  // Add markers and picture popups
  const markerBounds = [];

  locations.forEach((location) => {
    const marker = L.marker([location.lat, location.lng]).addTo(map);

    marker.bindPopup(`
      <div class="map-popup">
        <img
          src="${location.image}"
          alt="${location.name}"
          onerror="this.style.display='none'"
        >
        <h3>${location.name}</h3>
        <p>${location.description}</p>
      </div>
    `);

    markerBounds.push([location.lat, location.lng]);
  });

  // Automatically show all markers within the map
  map.fitBounds(markerBounds, {
    padding: [25, 25]
  });

  // Fix map display when the page finishes loading
  setTimeout(() => map.invalidateSize(), 250);
}

createContactMap();


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get the values entered by the visitor
        const name = document.getElementById("fullName").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        // Prepare the email content
        const body =
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`;

        // Open the visitor's email application
        const mailtoLink =
            `mailto:mjsitonlauron8@gmail.com` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

    });

}
