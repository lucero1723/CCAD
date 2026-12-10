import { Head, Link, router } from '@inertiajs/react';

interface Stats {
    totalRentals: number;
    totalDivers: number;
    totalEquipment: number;
    availableEquipment: number;
    rentedEquipment: number;
    totalRevenue: number;
}

interface RecentRental {
    id: number;
    diver?: {
        diver_name: string;
    } | null;
    diveSite?: {
        site_name: string;
    } | null;
    rental_start: string;
    rental_end: string;
    total_charge: string | number;
}

interface DashboardProps {
    stats: Stats;
    recentRentals: RecentRental[];
}

export default function Dashboard({
    stats = {
        totalRentals: 0,
        totalDivers: 0,
        totalEquipment: 0,
        availableEquipment: 0,
        rentedEquipment: 0,
        totalRevenue: 0,
    },
    recentRentals = [],
}: DashboardProps) {
    const formatCurrency = (amount: number | string) => {
        return new Intl.NumberFormat('en-PH', {
            style: 'currency',
            currency: 'PHP',
        }).format(Number(amount));
    };

    const statCards = [
        {
            title: 'Total Rentals',
            value: stats.totalRentals,
            icon: '📋',
            color: 'bg-blue-100 text-blue-700',
        },
        {
            title: 'Total Divers',
            value: stats.totalDivers,
            icon: '🤿',
            color: 'bg-green-100 text-green-700',
        },
        {
            title: 'Total Equipment',
            value: stats.totalEquipment,
            icon: '🧰',
            color: 'bg-purple-100 text-purple-700',
        },
        {
            title: 'Available Equipment',
            value: stats.availableEquipment,
            icon: '✅',
            color: 'bg-emerald-100 text-emerald-700',
        },
        {
            title: 'Rented Equipment',
            value: stats.rentedEquipment,
            icon: '📦',
            color: 'bg-orange-100 text-orange-700',
        },
        {
            title: 'Total Revenue',
            value: formatCurrency(stats.totalRevenue),
            icon: '💰',
            color: 'bg-yellow-100 text-yellow-700',
        },
    ];

    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-gray-100">
                {/* Navigation */}
                <nav className="bg-slate-900 text-white shadow-lg">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                        <Link
                            href="/dashboard"
                            className="text-xl font-bold tracking-wide"
                        >
                            🌊 Diving Resort Management
                        </Link>

                        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
                            <Link
                                href="/dashboard"
                                className="text-blue-300 transition hover:text-white"
                            >
                                Dashboard
                            </Link>

                            <Link
                                href="/rentals"
                                className="transition hover:text-blue-300"
                            >
                                Rentals
                            </Link>

                            <Link
                                href="/equipment"
                                className="transition hover:text-blue-300"
                            >
                                Equipment
                            </Link>

                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="rounded-lg bg-red-600 px-4 py-2 transition hover:bg-red-700"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="mx-auto max-w-7xl px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Dashboard
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Welcome to the Diving Resort Management System.
                        </p>
                    </div>

                    {/* Statistics */}
                    <section>
                        <h2 className="mb-4 text-xl font-bold text-gray-800">
                            Overview
                        </h2>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {statCards.map((stat) => (
                                <div
                                    key={stat.title}
                                    className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">
                                                {stat.title}
                                            </p>

                                            <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                                {stat.value}
                                            </h3>
                                        </div>

                                        <div
                                            className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${stat.color}`}
                                        >
                                            {stat.icon}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quick Actions */}
                    <section className="mt-10">
                        <h2 className="mb-4 text-xl font-bold text-gray-800">
                            Quick Actions
                        </h2>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                            <Link
                                href="/rentals"
                                className="rounded-xl bg-blue-700 p-6 text-white shadow-sm transition hover:bg-blue-800"
                            >
                                <h3 className="text-xl font-bold">
                                    📋 Rental Management
                                </h3>

                                <p className="mt-2 text-sm text-blue-100">
                                    View and manage equipment rentals.
                                </p>

                                <p className="mt-5 font-semibold">
                                    View Rentals →
                                </p>
                            </Link>

                            <Link
                                href="/rentals/create"
                                className="rounded-xl bg-green-700 p-6 text-white shadow-sm transition hover:bg-green-800"
                            >
                                <h3 className="text-xl font-bold">
                                    ➕ Create New Rental
                                </h3>

                                <p className="mt-2 text-sm text-green-100">
                                    Register a new equipment rental.
                                </p>

                                <p className="mt-5 font-semibold">
                                    Add Rental →
                                </p>
                            </Link>

                            <Link
                                href="/equipment"
                                className="rounded-xl bg-purple-700 p-6 text-white shadow-sm transition hover:bg-purple-800"
                            >
                                <h3 className="text-xl font-bold">
                                    🧰 Equipment Management
                                </h3>

                                <p className="mt-2 text-sm text-purple-100">
                                    View, add, edit, and manage diving equipment.
                                </p>

                                <p className="mt-5 font-semibold">
                                    Manage Equipment →
                                </p>
                            </Link>
                        </div>
                    </section>

                    {/* Recent Rentals */}
                    <section className="mt-10">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-xl font-bold text-gray-800">
                                Recent Rentals
                            </h2>

                            <Link
                                href="/rentals"
                                className="text-sm font-semibold text-blue-700 hover:text-blue-900"
                            >
                                View All →
                            </Link>
                        </div>

                        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                            <table className="w-full min-w-[700px] text-left">
                                <thead className="bg-gray-50 text-sm text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Rental ID</th>
                                        <th className="px-6 py-4">Diver</th>
                                        <th className="px-6 py-4">Dive Site</th>
                                        <th className="px-6 py-4">Start Date</th>
                                        <th className="px-6 py-4">End Date</th>
                                        <th className="px-6 py-4">Total Charge</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {recentRentals.length > 0 ? (
                                        recentRentals.map((rental) => (
                                            <tr
                                                key={rental.id}
                                                className="transition hover:bg-gray-50"
                                            >
                                                <td className="px-6 py-4 font-semibold text-gray-800">
                                                    #{rental.id}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {rental.diver?.diver_name ?? 'N/A'}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {rental.diveSite?.site_name ?? 'N/A'}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {rental.rental_start}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {rental.rental_end}
                                                </td>

                                                <td className="px-6 py-4 font-semibold text-gray-800">
                                                    {formatCurrency(rental.total_charge)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="px-6 py-10 text-center text-gray-500"
                                            >
                                                No rental records found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="mt-12 border-t border-gray-200 bg-white py-5 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} Diving Resort Management System. All rights reserved.
                </footer>
            </div>
        </>
    );
}
