export default function Skills() {
  const skills = [
    "HTML5", "CSS3", "JavaScript (ES6+)", "React.js", 
    "Tailwind CSS", "Bootstrap", "Git & GitHub", "Responsive Design","C","Python","SQL","ML & Data Analysis"
  ];

  return (
    <section id="skills" className="py-20 bg-purple-50">
      <div className="max-w-5xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-14 text-purple-600">
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center"
            >
              <p className="text-gray-900 font-semibold text-lg">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
