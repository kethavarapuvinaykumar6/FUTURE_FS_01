import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
        
        {/* Left side - Name/Brand */}
        <h2 className="text-lg font-semibold mb-4 md:mb-0">
          © {new Date().getFullYear()} Kethavarapu Vinay Kumar
        </h2>

        {/* Right side - Social Links */}
        <div className="flex space-x-6 text-2xl">
          <a 
            href="https://github.com/kethavarapuvinaykumar6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition"
          >
            <FaGithub />
          </a>
          <a 
            href="https://www.linkedin.com/in/vinay-kumar-kethavarapu-232505306" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition"
          >
            <FaLinkedin />
          </a>
          <a 
            href="mailto:kethavarapuvinaykumar6@gmail.com" 
            className="hover:text-purple-500 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}
