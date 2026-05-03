import { Users } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-100 border ${isActive
            ? 'bg-gray-100 text-gray-900 border-gray-200'
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 border-transparent'
        }`;

    const mobileLinkClass = ({ isActive }) =>
        `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-100 ${isActive
            ? 'bg-gray-100 text-gray-900'
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
        }`;

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-14">

                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                            <Users size={15} className="text-blue-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 tracking-tight">
                            Person CRUD
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        <NavLink to="/home" className={linkClass}>Home</NavLink>
                        <NavLink to="/about" className={linkClass}>About</NavLink>
                        <NavLink to="/person" className={linkClass}>Person</NavLink>
                    </nav>

                    {/* Mobile button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                        {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-200 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="px-4 pb-3 pt-1 space-y-1 border-t border-gray-100">
                    <NavLink to="/" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/about" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>About</NavLink>
                    <NavLink to="/person" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>Person</NavLink>
                </div>
            </div>
        </header>
    );
};

export default Navbar;