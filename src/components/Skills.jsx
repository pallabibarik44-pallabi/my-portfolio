
function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB"
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-10">

      <h1 className="text-4xl font-bold text-center mb-14">
        My <span className="text-cyan-400">Skills</span>
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

        {skills.map((skill, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-slate-700 p-8 rounded-xl text-center hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
          >

            <h2 className="text-xl font-semibold text-cyan-400">
              {skill}
            </h2>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;
