import profilePic from "../assets/profile2.png"; // adjust path

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 md:pt-32 flex items-center bg-gradient-to-r from-purple-100 via-purple-200 to-purple-50"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center md:justify-between">
        
        {/* Left: Profile Photo */}
        <div className="md:w-1/2 flex justify-center md:justify-start mb-10 md:mb-0 relative">
          {/* Gradient square background */}
          <div className="absolute -left-4 top-0 w-80 h-80 md:w-[28rem] md:h-[28rem] bg-gradient-to-tr from-blue-400 via-purple-500 to-purple-300 shadow-2xl -z-10 rounded-3xl"></div>
          
          {/* Profile Image with border & shadow */}
          <img
            src={profilePic}
            alt="Kethavarapu Vinay Kumar"
            className="relative rounded-3xl border-4 border-white shadow-[0_0_40px_rgba(128,90,213,0.6)] w-72 md:w-96"
          />
        </div>

        {/* Right: Intro Text */}
        <div className="md:w-1/2 text-center md:text-left md:ml-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Hi, I’m Kethavarapu Vinay Kumar
          </h1>
          <p className="text-xl md:text-2xl text-gray-900 mb-6 leading-relaxed">
            Frontend Developer & Aspiring Software Engineer.<br/>
            I craft{" "}
            <span className="text-purple-600 font-semibold">
              beautiful, responsive, and user-friendly interfaces
            </span>{" "}
            with React.js and Tailwind CSS.
          </p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:bg-purple-700 hover:shadow-xl transition transform hover:-translate-y-1"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
