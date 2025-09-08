import {Menu, X} from 'lucide-react';
import logo from '../assets/logo.png';
import {useState } from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
    

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleNavbar = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    }
  return (
    <nav className="sticky top-0 z-50 py-4 backdrop-blur-lg border-b border-neutral-700/80">
        <div className="container px-4 mx-auto relative text-sm">
            <div className="flex justify-between items-center">
                <div className="flex items-center flex-shrink-0">
                    <img src={logo} alt="logo" className="h-10 w-10 mr-3"/>
                    <span className="text-lg tracking-tight">Ipace</span>
                </div>
                <ul className='hidden lg:flex ml-14 space-x-12'>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="">About</Link>
                    </li>
                    <li>
                        <Link to="">Services</Link>
                    </li>
                    <li>
                        <Link to="">Contact</Link>
                    </li>
                    <li>
                        <Link to="/products">Products</Link>
                    </li>
                    <li>
                        <Link to="/blog">Blog</Link>
                    </li>
                </ul>
               
                <div className="hidden lg:flex justify-center space-x-12 items-center">
                    <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounder-lg">Get In Touch</a>
                </div>
                <div className="lg:hidden md-flex flex-col justify-end">
                    <button onClick={toggleNavbar}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {mobileMenuOpen && (
                <div className="fixed right-0 z-20 bg-blue-950 w-full p-12 flex flex-col justify-center items-center lg:hidden">
                    <ul>
                        <li className='py-3'>
                        <Link to="/">Home</Link>
                    </li>
                    <li className='py-3'>
                        <Link to="">About</Link>
                    </li>
                    <li className='py-3'>
                        <Link to="">Services</Link>
                    </li>
                    <li className='py-3'>
                        <Link to="">Contact</Link>
                    </li>
                    <li className='py-3'>
                        <Link to="/products">Products</Link>
                    </li>
                    <li className='py-3'>
                        <Link to="/blog">Blog</Link>
                    </li>
                    </ul>
                    <div className="flex space-x-6">
                            <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounder-md">Get In Touch</a>
                    </div>
                </div>
                )}
        </div>
    </nav>
  )
}

export default Navbar
