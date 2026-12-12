
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-10 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-cyan-400">
        Portfolio.
      </h1>

      <ul className="flex gap-8">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

    </nav>
  );
}

export default Navbar;

