
function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio built using React and Tailwind CSS.",
      tech: "React, Tailwind CSS"
    },
    {
      title: "Post Management App",
      description: "A React application to fetch, add, edit, delete and search posts.",
      tech: "React, JavaScript, API"
    },
    {
      title: "MERN Stack Project",
      description: "A full-stack web application with frontend and backend integration.",
      tech: "React, Node.js, Express, MongoDB"
    }
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-10">

      <h1 className="text-4xl font-bold text-center mb-14">
        My <span className="text-cyan-400">Projects</span>
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-slate-700 rounded-xl p-7 hover:border-cyan-400 transition duration-300"
          >

            <h2 className="text-2xl font-bold text-cyan-400 mb-4">
              {project.title}
            </h2>

            <p className="text-gray-400 leading-7 mb-5">
              {project.description}
            </p>

            <p className="text-sm text-cyan-300 mb-6">
              {project.tech}
            </p>

            <button className="bg-cyan-400 text-slate-950 px-5 py-2 rounded-lg font-semibold">
              View Project
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
