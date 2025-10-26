export default function AboutPage() {
  return (
    <section className="min-h-screen bg-gray-100 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          About <span className="text-blue-600">Me</span>
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          I’m a dedicated developer passionate about crafting beautiful user interfaces and 
          robust backend solutions. My goal is to grow as a professional in the software 
          industry by learning, building, and collaborating on impactful projects.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="backdrop-blur-lg bg-white/80 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
          <h3 className="text-2xl font-bold text-blue-600 mb-3">Education</h3>
          <ul className="space-y-2 text-gray-700">
            <li><strong>BCA,</strong> Bishop Heber College, Trichy — CGPA: 7.9/10</li>
            <li><strong>HSC,</strong> Bharathi Vidhyalaya HR SEC School, Namakkal — 77.3%</li>
            <li><strong>SSLC,</strong> Bharathi Vidhyalaya HR SEC School, Namakkal — 76.8%</li>
          </ul>
        </div>

        <div className="backdrop-blur-lg bg-white/80 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
          <h3 className="text-2xl font-bold text-blue-600 mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "HTML5", "CSS3", "JavaScript", "React", "Node.js",
              "Express.js", "MongoDB", "Bootstrap", "Git", "Netlify"
            ].map(skill => (
              <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}




