// Example project data
const projects = [
    {
        title: "Personal Blog",
        description: "A blog website to share my thoughts and tutorials.",
        link: "#"
    },
    {
        title: "Portfolio Website",
        description: "A digital portfolio showcasing my work and skills.",
        link: "#"
    },
    {
        title: "Weather App",
        description: "A web app that fetches weather information using APIs.",
        link: "#"
    }
];

// Dynamically display projects
const projectListElem = document.getElementById('project-list');
projects.forEach(project => {
    const div = document.createElement('div');
    div.className = 'project';
    div.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
    `;
    projectListElem.appendChild(div);
});

// Contact form handling (demo, no backend)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('form-message').textContent = "Thank you for contacting me!";
    this.reset();
});