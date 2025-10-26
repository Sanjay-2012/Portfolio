export default function ContactPage() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-20 px-6">
      <div className="max-w-lg mx-auto bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-10">
          Get in <span className="text-blue-600">Touch</span>
        </h2>
        <div className="space-y-4 text-gray-700 text-center">
          <p><strong>Name:</strong> Sanjay S</p>
          <p><strong>Location:</strong> Bangalore, Karnataka</p>
          <p><strong>Email:</strong> 
            <a href="mailto:sanjaysaravanan200420@gmail.com" className="text-blue-600 hover:underline">
              sanjaysaravanan200420@gmail.com
            </a>
          </p>
          <p><strong>Phone:</strong> 
            <a href="tel:9003586560" className="text-blue-600 hover:underline">
              9003586560
            </a>
          </p>
        </div>
        <div className="flex justify-center gap-6 mt-8">
          <a href="https://linkedin.com/in/sanjay-saravanan20" target="_blank" className="text-blue-600 hover:text-blue-800 text-xl">
            💼 LinkedIn
          </a>
          <a href="https://github.com/Sanjay-2012" target="_blank" className="text-gray-800 hover:text-gray-600 text-xl">
            💻 GitHub
          </a>
        </div>
      </div>
    </section>
  );
}




