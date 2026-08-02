export default function Experience() {
  const experiences = [
    {
      role: "Shopify Developer",
      company: "Softvence Agency (Betopia Group)",
      duration: "Nov 2025 - Present",
      description: "Working as a Shopify Developer at Softvence Agency (Betopia Group). Building custom Shopify store layouts using Liquid, HTML, CSS, and JS, cleaning and managing product inventories, and delivering high-converting stores for global clients."
    },
    {
      role: "Shopify Developer Intern",
      company: "Robo Tech Valley",
      duration: "3 Months Internship",
      description: "Completed a 3-month internship gaining hands-on experience in web development, Shopify store setup, Liquid component design, and responsive frontend layouts."
    },
    {
      role: "B.Sc. in Computer Science & Engineering",
      company: "Green University of Bangladesh",
      duration: "Completed",
      description: "Completed B.Sc. in CSE from Green University of Bangladesh. Focused on web technologies, software engineering, algorithms, database systems, and data analysis."
    }
  ];

  return (
    <section id="experience" className="py-10 md:py-20 px-6 max-w-[1700px] mx-auto w-full relative z-10 overflow-hidden">
      <div className="text-center mb-16 relative" data-aos="fade-up" data-aos-duration="800">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full z-[-1]"></div>
        <span className="text-cyan-500 dark:text-cyan-400 font-bold uppercase tracking-[0.2em] text-sm mb-3 block">Career & Education</span>
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
          My <span className="text-gradient">Journey</span>
        </h2>
      </div>

      <div className="relative border-l-2 border-cyan-500/30 dark:border-white/10 ml-4 md:ml-12 space-y-12">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="relative pl-8 md:pl-12"
            data-aos="fade-left"
            data-aos-delay={index * 150}
            data-aos-duration="800"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_#00e5ff] border-2 border-gray-950 z-10 before:absolute before:inset-0 before:bg-cyan-400 before:rounded-full before:animate-ping before:opacity-50"></div>
            
            <div className="glass-panel group hover:border-cyan-500/50 hover:bg-white/60 dark:hover:bg-[#11131a]/80 transition-all duration-500 p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-5">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors tracking-tight">{exp.role}</h3>
                  <p className="text-purple-600 dark:text-purple-400 font-bold text-lg mt-1">{exp.company}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="inline-block px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-100 to-white dark:from-cyan-900/30 dark:to-cyan-900/10 text-cyan-700 dark:text-cyan-300 text-sm font-bold border border-cyan-200 dark:border-cyan-800/50 shadow-sm tracking-wide">
                    {exp.duration}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
