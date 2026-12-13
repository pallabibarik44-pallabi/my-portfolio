
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
const links = [
  { name: 'Home', path: '/' },
  { name: 'About me', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' }
];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#030514]/95 backdrop-blur-xl border-b border-cyan-400/30 shadow-[0_4px_25px_rgba(0,180,255,0.12)] px-6 md:px-12 py-5">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400 hover:scale-110 transition duration-300"
        >
          PB<span>..</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-3 md:gap-8 text-xs md:text-sm">

          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-300 font-semibold drop-shadow-[0_0_8px_rgba(0,200,255,0.8)]"
                  : "text-gray-300 hover:text-cyan-300 hover:drop-shadow-[0_0_8px_rgba(0,200,255,0.8)] transition duration-300"
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>

      </div>

      {/* Neon Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-purple-500"></div>

    </nav>
  );
}

export default Navbar;
