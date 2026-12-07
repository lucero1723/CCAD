
interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen w-full bg-white">

            <div className="grid min-h-screen w-full bg-white md:grid-cols-2">

                {/* Left Ocean Section */}
                <div className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-800 p-12 text-white md:flex">

                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

                    <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

                    {/* Logo and Resort Name */}
                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/ccad-diver-icon.png"
                                alt="Scuba Diver Logo"
                                className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                            />

                            <p className="text-sm font-semibold tracking-wide text-cyan-100">
                                Scuba Diving Resort
                            </p>
                        </div>
                    </div>

                    {/* Welcome Text */}
                    <div className="relative z-10">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
                            Explore the underwater world
                        </p>

                        <h1 className="text-4xl font-bold leading-tight">
                            Your Next
                            <br />
                            Adventure
                            <br />
                            Begins Here.
                        </h1>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
                            Manage your diving resort equipment rentals
                            and create unforgettable underwater experiences.
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="relative z-10 text-xs text-blue-200">
                        © 2026 Scuba Diving Resort. All rights reserved.
                    </div>
                </div>

                {/* Right Login Section */}
                <div className="flex min-h-screen flex-col justify-center px-6 py-4 sm:px-12 sm:py-5 lg:px-20">

                    {/* Logo and Heading */}
                    <div className="mb-8 flex flex-col items-center text-center">
                        <img
                            src="/images/ccad-diver-icon.png"
                            alt="Scuba Diver Logo"
                            className="mb-5 h-24 w-24 object-contain"
                        />

                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            {title}
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            {description}
                        </p>
                    </div>

                    {/* Login Form */}
                    <div className="w-full">
                        {children}
                    </div>

                    {/* Bottom Text */}
                    <p className="mt-10 text-center text-xs text-slate-400">
                        Scuba Diving Resort Management System
                    </p>
                </div>

            </div>
        </div>
    );
}
