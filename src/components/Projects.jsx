
import React, { useRef } from "react";

function Projects() {
  const sliderRef = useRef(null);

  const projects = [
    {
      title: "Portfolio Website",
      number: "01",
      icon: "🌐",
      description: "A responsive personal portfolio built using React and Tailwind CSS to showcase my skills, projects and professional profile.",
      tech: ["React.js", "Tailwind CSS", "JavaScript"],
      category: "FRONTEND DEVELOPMENT"
    },
    {
      title: "Post Management App",
      number: "02",
      icon: "⚡",
      description: "A React application to fetch, add, edit, delete and search posts using API integration and state management.",
      tech: ["React.js", "JavaScript", "REST API"],
      category: "REACT APPLICATION"
    },
    {
      title: "E-Commerce Website",
      number: "03",
      icon: "🛒",
      description: "An online shopping website where users can explore products, view product details and enjoy a smooth shopping experience.",
      tech: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
      category: "E-COMMERCE APPLICATION"
    }
  ];

  const slide = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * sliderRef.current.clientWidth,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden bg-[#030514] text-white px-6 md:px-10 py-4">

      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid"></div>
      <div className="absolute inset-0 cyber-glow"></div>

      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col justify-center">

        {/* Heading */}
        <div className="text-center mb-6">

          <span className="text-cyan-400 text-xs md:text-sm tracking-[5px]">
            MY RECENT WORK
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-3">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400">
              Projects
            </span>
          </h1>

          <div className="w-28 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm leading-6">
            Explore some of my projects where I have applied my
            technical knowledge and development skills.
          </p>

        </div>

        {/* Carousel */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3"
          style={{ scrollbarWidth: "none" }}
        >

          {projects.map((project) => (

            <div
              key={project.number}
              className="group relative min-w-full md:min-w-[calc((100%-2.5rem)/2)] snap-start bg-[#0b1428]/90 border border-cyan-500/20 rounded-2xl p-5 md:p-6 backdrop-blur-md hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,200,255,0.15)] transition-all duration-500"
            >

              <div className="flex justify-between items-center mb-5">

                <span className="text-xs tracking-widest text-purple-400">
                  PROJECT {project.number}
                </span>

                <span className="text-3xl group-hover:scale-125 transition duration-500">
                  {project.icon}
                </span>

              </div>

              <p className="text-xs tracking-widest text-cyan-400 mb-2">
                {project.category}
              </p>

              <h2 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition">
                {project.title}
              </h2>

              <p className="text-gray-400 leading-6 text-sm min-h-[72px]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5 mb-5">

                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300"
                  >
                    {item}
                  </span>
                ))}

              </div>

              <div className="h-[2px] w-full bg-slate-700 overflow-hidden rounded-full">
                <div className="h-full w-full bg-gradient-to-r from-purple-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700"></div>
              </div>

            </div>

          ))}

        </div>

        {/* Arrow Buttons */}
        <div className="flex justify-center gap-5 mt-5">

          <button
            onClick={() => slide(-1)}
            className="w-11 h-11 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition text-2xl"
            aria-label="Previous projects"
          >
            ←
          </button>

          <button
            onClick={() => slide(1)}
            className="w-11 h-11 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition text-2xl"
            aria-label="Next projects"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}

export default Projects;
