"use client";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="hero min-h-[80vh] bg-blue-700 text-white">
            <div className="hero-content flex-col lg:flex-row-reverse gap-10">
                <img
                    src="https://images.unsplash.com/photo-1582750433449-648ed127bb54"
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold">Your Health, Our Priority</h1>
                    <p className="py-6 max-w-lg">
                        Medora Hospital System provides advanced healthcare solutions with digital appointment booking and secure medical records.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/appointments" className="btn bg-white text-blue-700">
                            Book Appointment
                        </Link>
                        <Link href="/doctors" className="btn btn-outline text-white border-white">
                            Find a Doctor
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
