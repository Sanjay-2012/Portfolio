export default function HomePage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 text-white text-center px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_70%)]"></div>

      <div className="relative z-10 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-2xl animate-fadeIn">
          Hi, I'm <span className="text-yellow-300">Sanjay</span> 👋
        </h1>
        <p className="text-lg md:text-xl leading-relaxed text-gray-100 mb-10">
          A passionate <span className="font-semibold">BCA graduate</span> and aspiring 
          <span className="text-yellow-300"> Full Stack Developer</span>, building 
          interactive, responsive, and modern web applications using the 
          <span className="font-semibold"> MERN Stack.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="/projects"
            className="bg-yellow-400 text-gray-900 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-110 hover:shadow-yellow-300 transition-transform duration-300"
          >
            🚀 View My Work
          </a>
          <a
            href="https://linkedin.com/in/sanjay-saravanan20"
            target="_blank"
            className="bg-transparent border border-white px-8 py-3 rounded-full hover:bg-white hover:text-gray-900 transition duration-300"
          >
            💼 Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}



