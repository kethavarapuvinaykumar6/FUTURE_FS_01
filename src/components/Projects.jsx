import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projects = [
     {
      title: "Portfolio Website",
      description: "A personal portfolio built with React.js and Tailwind CSS showcasing projects and skills.",
      tech: ["HTML","Css","React.js", "TailwindCSS"],
      link: "#",
      github: "#"
    },
    {
      title: "DualTime",
      description: "A minimal web app displaying both digital and analog clocks in real time.",
      tech: ["HTML","CSS", "JavaScript"],
      link: "https://digital-analog-c.netlify.app/",
      github: "https://github.com/kethavarapuvinaykumar6/digital-analog-clock"
    },
    {
      title: "BlueMoon AI",
      description: "BlueMoon AI is a React chatbot using a cloned Gemini API for smart replies.",
      tech: [ "HTML", "CSS","JavaScript","ReactJS","Boostrap"],
      link: "https://bluemoon-ai.netlify.app/",
      github: "https://github.com/kethavarapuvinaykumar6/BlueMoon-AI"
    },
    {
      title: "Budget Bee",
      description: "BudgetBee is a React expense tracker that saves data using local storage.",
      tech: [ "HTML", "CSS","JavaScript","ReactJS","Tailwind"],
      link: "https://budgetbees.netlify.app/",
      github: "#"
    },
    {
      title: "Mini-E-Commerce Store",
      description: "Responsive online store with product listing, cart, and checkout features.",
      tech: ["HTML", "Css","JavaScript","ReactJS","Tailwind"],
      link: "https://mini-ecommerce-s.netlify.app",
      github: "https://github.com/kethavarapuvinaykumar6/-FUTURE_FS_02"
    },
    {
      title: "Spotify-Rebranding",
      description: "Spotify rebranding project showcasing modern UI/UX improvements.",
      tech: [ "HTML", "CSS","JavaScript","ReactJS","Tailwind"],
      link: "https://rebranding-spotify.netlify.app",
      github: "https://github.com/kethavarapuvinaykumar6/FUTURE_FS_03"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-purple-600 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="p-8 bg-white rounded-3xl shadow-md hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Title with Live icon */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">
                  {project.title}
                </h3>
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-600 text-xl transition"
                    title="Live Demo"
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>

              <p className="text-gray-700 mb-6">{project.description}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                {project.tech.map((tech, i) => (
                  <span 
                    key={i} 
                    className="inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 rounded-full text-xs md:text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub icon */}
              {project.github && (
                <div className="flex justify-center md:justify-end">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-800 hover:text-gray-900 text-2xl transition"
                    title="GitHub"
                  >
                    <FaGithub />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
