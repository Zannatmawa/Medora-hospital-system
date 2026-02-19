"use client";
import Link from "next/link";

export default function Navbar() {
    return (
        <div className="navbar bg-blue-700 text-white shadow-md px-4">

            {/* Navbar Start */}
            <div className="navbar-start">

                {/* Mobile Dropdown */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-white text-black rounded-box z-[1] mt-3 w-52 p-2 shadow"
                    >
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/doctors">Doctors</Link></li>
                        <li><Link href="/appointments">Appointments</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Logo / Brand Name */}
                <Link href="/" className="btn btn-ghost text-xl font-bold text-white">
                    Medora Hospital
                </Link>
            </div>

            {/* Navbar Center */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/doctors">Doctors</Link></li>
                    <li><Link href="/appointments">Appointments</Link></li>

                    <li>
                        <details>
                            <summary>Services</summary>
                            <ul className="p-2 bg-white text-black w-40 rounded-box shadow">
                                <li><Link href="/services/cardiology">Cardiology</Link></li>
                                <li><Link href="/services/neurology">Neurology</Link></li>
                                <li><Link href="/services/pediatrics">Pediatrics</Link></li>
                            </ul>
                        </details>
                    </li>

                    <li><Link href="/contact">Contact</Link></li>
                </ul>
            </div>

            {/* Navbar End */}
            <div className="navbar-end gap-2">
                <Link href="/login" className="btn btn-outline btn-sm text-white border-white hover:bg-white hover:text-blue-700">
                    Login
                </Link>

                <Link href="/dashboard" className="btn btn-white bg-white text-blue-700 btn-sm">
                    Dashboard
                </Link>
            </div>
        </div>
    );
}
