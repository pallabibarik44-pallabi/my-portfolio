
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] md:h-[calc(100vh-80px)] overflow-hidden bg-[#030514] text-white">

      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid"></div>
      <div className="absolute inset-0 cyber-glow"></div>
      <div className="absolute top-10 left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-[calc(100vh-80px)] md:h-full grid md:grid-cols-2 items-center px-7 md:px-12 py-8 md:py-6">

        {/* Left Content */}
        <div className="hero-content">

          <span className="inline-flex items-center gap-2 border border-purple-500/40 bg-purple-500/10 px-4 py-2 rounded-full text-xs text-purple-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
            MERN STACK DEVELOPER
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight">
            Hey, I'm<br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 animate-gradient">
              Pallabi_Barik
            </span>
          </h1>

          <div className="w-48 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mt-5 mb-6 rounded-full animate-line"></div>

          <h2 className="text-lg md:text-xl text-cyan-300 mb-4">
            Frontend & MERN Stack Developer
          </h2>

          <p className="text-gray-400 text-sm md:text-base leading-7 max-w-lg">
            I have completed my Master's in Computer Applications.
            I am passionate about building modern, responsive and
            user-friendly web applications using React, JavaScript
            and the MERN stack. I enjoy solving problems and learning
            new technologies to create meaningful digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-7">

            <a
              href="https://github.com/pallabibarik44-pallabi"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-110 hover:shadow-lg hover:shadow-purple-500/40 transition duration-300"
            >
              GitHub ↗
            </a>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg border border-cyan-400/60 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 hover:scale-110 transition duration-300"
            >
              Contact Me →
            </Link>

          </div>

          {/* Social Links */}
          <div className="flex gap-5 mt-7 text-sm text-gray-400">

            <a
              href="https://github.com/pallabibarik44-pallabi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              LinkedIn ↗
            </a>

          </div>
        </div>

        {/* Animated Tech Orbit */}
        <div className="relative flex items-center justify-center mt-12 md:mt-0">

          <div className="tech-orbit animate-orbit-float">

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            {/* Center */}
            <div className="tech-center animate-center-glow">
              <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-500">
                PB
              </span>

              <span className="text-xs tracking-[5px] text-gray-400 mt-3">
                DEVELOPER
              </span>
            </div>

            {/* Floating Tech Cards */}
            <div className="tech-card tech-react">
              <span className="text-3xl text-cyan-300">⚛</span>
              <span>React</span>
            </div>

            <div className="tech-card tech-js">
              <span className="text-2xl font-bold text-yellow-300">JS</span>
              <span>JavaScript</span>
            </div>

            <div className="tech-card tech-node">
              <span className="text-2xl font-bold text-green-400">N</span>
              <span>Node.js</span>
            </div>

            <div className="tech-card tech-mongo">
              <span className="text-2xl font-bold text-green-400">M</span>
              <span>MongoDB</span>
            </div>

            <div className="tech-card tech-ts">
              <span className="text-2xl font-bold text-blue-400">SQ</span>
              <span>SQL</span>
            </div>

            <div className="tech-card tech-css">
              <span className="text-2xl font-bold text-blue-300">CSS</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
