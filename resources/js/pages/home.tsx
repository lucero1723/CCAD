import { Head, Link } from '@inertiajs/react';

export default function Home() {
    return (
        <>
            <Head title="Welcome to Scuba Diving Resort" />

            <div className="min-h-screen bg-white text-gray-900">

                {/* Navigation */}
                <nav className="flex items-center justify-between border-b px-6 py-5 md:px-12">
                    <h1 className="text-xl font-bold text-blue-950">
                        SCUBA DIVING RESORT
                    </h1>

                    <div className="flex items-center gap-6">
                        <a href="#about" className="hidden md:block hover:text-blue-600">
                            About
                        </a>

                        <a href="#services" className="hidden md:block hover:text-blue-600">
                            Services
                        </a>

                        <a href="#contact" className="hidden md:block hover:text-blue-600">
                            Contact
                        </a>

                        <Link
                            href="/login"
                            className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                        >
                            Admin Login
                        </Link>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative flex min-h-[580px] items-center overflow-hidden bg-slate-950 px-6 py-24 text-white md:px-16">

                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center opacity-40" />

                    <div className="relative z-10 max-w-3xl">
                        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
                            Explore the underwater world
                        </p>

                        <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                            Discover the Beauty Beneath the Ocean
                        </h2>

                        <p className="mt-6 max-w-xl text-lg text-gray-200">
                            Welcome to Scuba Diving Resort.
                            Explore diving experiences and discover
                            our equipment rental services.
                        </p>

                        <a
                            href="#services"
                            className="mt-8 inline-block rounded-lg bg-white px-7 py-4 font-semibold text-black transition hover:bg-blue-100"
                        >
                            Explore Our Services
                        </a>
                    </div>
                </section>

                {/* About */}
                <section id="about" className="mx-auto max-w-7xl px-6 py-24">
                    <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                        About Us
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
                        Welcome to Scuba Diving Resort
                    </h2>

                    <p className="mt-5 max-w-3xl leading-8 text-gray-600">
                        Our resort provides an organized equipment
                        rental management experience for diving
                        activities. We aim to make equipment rental
                        monitoring easier, more convenient, and
                        more efficient.
                    </p>
                </section>

                {/* Services */}
                <section id="services" className="bg-gray-50 px-6 py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-12 text-center">
                            <p className="font-semibold uppercase tracking-widest text-blue-600">
                                Our Services
                            </p>

                            <h2 className="mt-3 text-3xl font-bold text-blue-950">
                                Explore Our Services
                            </h2>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">

                            <div className="rounded-2xl bg-white p-8 shadow-sm">
                                <div className="text-4xl">🤿</div>
                                <h3 className="mt-5 text-xl font-bold">
                                    Diving Equipment
                                </h3>
                                <p className="mt-3 text-gray-600">
                                    Organized information about diving
                                    equipment available for rental.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white p-8 shadow-sm">
                                <div className="text-4xl">🌊</div>
                                <h3 className="mt-5 text-xl font-bold">
                                    Dive Sites
                                </h3>
                                <p className="mt-3 text-gray-600">
                                    Discover diving locations and
                                    explore underwater experiences.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white p-8 shadow-sm">
                                <div className="text-4xl">📋</div>
                                <h3 className="mt-5 text-xl font-bold">
                                    Equipment Rentals
                                </h3>
                                <p className="mt-3 text-gray-600">
                                    Organized rental transactions and
                                    equipment monitoring.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="px-6 py-20 text-center">
                    <h2 className="text-3xl font-bold text-blue-950">
                        Ready to Explore?
                    </h2>

                    <p className="mt-4 text-gray-600">
                        Discover our resort and diving equipment services.
                    </p>

                    <Link
                        href="/login"
                        className="mt-7 inline-block rounded-lg bg-black px-7 py-4 font-semibold text-white hover:bg-gray-800"
                    >
                        Administrator Login
                    </Link>
                </section>

                {/* Footer */}
                <footer className="bg-black px-6 py-8 text-center text-sm text-gray-300">
                    © {new Date().getFullYear()} Scuba Diving Resort.
                    All rights reserved.
                </footer>

            </div>
        </>
    );
}
