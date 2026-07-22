// ===============================
// NAVIGATION LINKS
// ===============================

const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Projects & Hobbies", link: "#projects" },
    { name: "Contact", link: "#contact" }
];

const navLinks = document.getElementById("nav-links");

navItems.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
        <a href="${item.link}">
            ${item.name}
        </a>
    `;

    navLinks.appendChild(li);
});


// ===============================
// PROJECT
// ===============================

const projects = [
    {
        title: "My Portfolio",
        icon: "fa-solid fa-laptop-code"
    }
];

const projectContainer = document.querySelector(".project-container");

projects.forEach(project => {

    const card = document.createElement("div");

    card.className = "project-card";

    card.innerHTML = `
        <i class="${project.icon}"></i>

        <h3>${project.title}</h3>
    `;

    projectContainer.appendChild(card);

});


// ===============================
// HOBBIES
// ===============================

const hobbies = [

    {
        icon: "fa-solid fa-futbol",
        title: "Sports",
        description:
        "Playing sports helps me stay active while balancing my studies. It also teaches me teamwork, discipline, and perseverance."
    },

    {
        icon: "fa-solid fa-gamepad",
        title: "Online Games",
        description:
        "I enjoy playing online games because they improve my strategic thinking, teamwork, and problem-solving skills while helping me relax."
    },

    {
        icon: "fa-solid fa-tv",
        title: "Watching Anime",
        description:
        "Watching anime inspires my creativity through unique stories and motivates me to keep learning while enjoying my free time."
    }

];

const hobbiesContainer = document.getElementById("hobbies-container");

hobbies.forEach(hobby => {

    const card = document.createElement("div");

    card.className = "hobby-card";

    card.innerHTML = `

        <i class="${hobby.icon}"></i>

        <h3>${hobby.title}</h3>

        <p>${hobby.description}</p>

    `;

    hobbiesContainer.appendChild(card);

});


// ===============================
// CONTACT
// ===============================

const contacts = [

    {
        icon: "fa-brands fa-facebook",
        title: "Facebook",
        value: "Jaybee Miparanum Daroy"
    },

    {
        icon: "fa-solid fa-envelope",
        title: "Gmail",
        value: "jaybeedaroy@gmail.com"
    },

    {
        icon: "fa-brands fa-github",
        title: "GitHub",
        value: "DAROYJAYBEE"
    },

    {
        icon: "fa-solid fa-phone",
        title: "Contact Number",
        value: "+63 915 957 7284"
    }

];

const contactContainer = document.getElementById("contact-container");

contacts.forEach(contact => {

    const card = document.createElement("div");

    card.className = "contact-card";

    card.innerHTML = `

        <i class="${contact.icon}"></i>

        <h3>${contact.title}</h3>

        <p>${contact.value}</p>

    `;

    contactContainer.appendChild(card);

});


// ===============================
// HAMBURGER MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// ===============================
// CLOSE MENU AFTER CLICKING A LINK
// ===============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});