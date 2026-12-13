
function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#030514] text-white px-6 pt-16 pb-8 border-t border-cyan-500/20">

      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full -top-32 left-1/2 -translate-x-1/2"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">
              Pallavi Barik.
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              MERN Stack Developer
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Turning ideas into beautiful digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">

            <a
              href="https://github.com/pallabibarik44-pallabi"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl border border-cyan-500/30 text-gray-300 hover:text-cyan-300 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,200,255,0.15)] transition duration-300"
            >
              GitHub ↗
            </a>

            <a
              href="#"
              className="px-5 py-3 rounded-xl border border-purple-500/30 text-gray-300 hover:text-purple-300 hover:border-purple-400 transition duration-300"
            >
              LinkedIn ↗
            </a>

          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} Pallavi Barik. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs">
            Designed with <span className="text-cyan-400">♥</span> and React.js
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
