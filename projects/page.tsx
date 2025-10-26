const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Built a fully responsive e-Commerce website using HTML, CSS, and Bootstrap. Features a dynamic product listing and shopping cart.",
    link: "https://sanjay-2012.github.io/e-commerce_website/",
    tech: ["HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Tech Shop – E-commerce Web App",
    description:
      "Developed a React.js-based e-commerce app with Redux, React Router, and Netlify deployment for live access.",
    link: "http://tech-shop-13d874.netlify.app",
    tech: ["React", "Redux", "Netlify"],
  },
];

export default function ProjectsPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 py-20 px-6">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
        My <span className="text-blue-600">Projects</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-blue-600 mb-3">{project.title}</h3>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              target="_blank"
              className="text-blue-700 font-semibold hover:underline"
            >
              🔗 View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}




