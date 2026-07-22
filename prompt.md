Think as if you are a software engineer tasked with creating a modern, responsive personal portfolio website using **HTML, CSS, and JavaScript**. The website must include a **Navigation Bar**, **Hero Section**, **About Me Section**, **Projects & Hobbies Section**, **Contact Me Section**, and a **Footer**. In the navigation bar, place **"My Portfolio"** on the left side. In the Hero section, display my name, **Jaybee Daroy**, along with a short introduction about me as a **3rd-year college student** aspiring to become a **Full Stack Developer**. Combine the **Projects** and **Hobbies** into one section instead of separating them. Under Projects, display only **"My Portfolio"** without a description, but make it visually appealing with animations or modern UI effects. Under Hobbies, include **Sports**, **Online Games**, and **Watching Anime**, each with a short description related to me as a student. In the Contact Me section, include only **Facebook**, **Gmail**, **GitHub**, and **Contact Number**. Give the entire website a modern yet classic design with smooth animations, a responsive layout, and a professional appearance.

The portfolio website must consist:

• Navigation bar
• Hero section
• About me section
• Projects or Hobbies section
• Contact me section
• Footer

What to submit:

• GitHub or Google Drive link of your portfolio source code.
• Screenshot or Google Docs link of your prompts.

Example:
Your portfolio has projects section, instead of hard coding

<div>Project 1</div>  
<div>Project 2</div>  
<div>Project 3</div> You can use:
const projects = [
    { name: "Project 1" },
    { name: "Project 2" },
    { name: "Project 3" }
];
const projectsContainer = document.getElementById("projects-container");

projects.forEach(project => {
    const projectCard = document.createElement("div");

projectCard.className = "project-card";  
    projectCard.textContent = project.name;  

    projectsContainer.appendChild(projectCard);

});

and in the html you can just have:

<section>  
            <h2>Projects</h2>  
            <div id="projects-container"></div>  
    </section> 

"Prompt refined by AI(ChatGPT)"