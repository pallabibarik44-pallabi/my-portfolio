
function Skills() {
  const skills = [
    { name: "HTML", icon: "🌐", level: "Advanced" },
    { name: "CSS", icon: "🎨", level: "Advanced" },
    { name: "JavaScript", icon: "⚡", level: "Intermediate" },
    { name: "React.js", icon: "⚛️", level: "Intermediate" },
    { name: "Tailwind CSS", icon: "💨", level: "Intermediate" },
    { name: "Node.js", icon: "🟢", level: "Intermediate" },
    { name: "Express.js", icon: "🚀", level: "Intermediate" },
    { name: "MongoDB", icon: "🍃", level: "Intermediate" }
  ];

  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden bg-[#030514] text-white px-6 md:px-10 py-4">

      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid"></div>
      <div className="absolute inset-0 cyber-glow"></div>

      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col justify-center">

        {/* Heading */}
        <div className="text-center mb-7">
          <span className="text-cyan-400 text-xs md:text-sm tracking-[5px]">
            MY TECHNICAL EXPERTISE
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-3">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400">
              Skills
            </span>
          </h1>

          <div className="w-28 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm leading-6">
            Technologies and tools I use to build modern,
            responsive and user-friendly web applications.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-[#0b1428]/90 border border-cyan-500/20 p-4 md:p-5 rounded-2xl text-center backdrop-blur-md hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,200,255,0.18)] transition-all duration-500"
            >

              <div className="text-3xl md:text-4xl mb-3 group-hover:scale-125 transition duration-500">
                {skill.icon}
              </div>

              <h2 className="text-sm md:text-lg font-semibold text-cyan-300">
                {skill.name}
              </h2>

              <p className="text-[10px] md:text-xs text-purple-400 mt-2 tracking-widest">
                {skill.level}
              </p>

              <div className="w-full h-[2px] bg-slate-700 mt-4 overflow-hidden rounded-full">
                <div className="h-full w-full bg-gradient-to-r from-purple-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700"></div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
