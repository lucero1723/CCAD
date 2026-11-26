import { Head, Link } from '@inertiajs/react';

interface DashboardStats {
    totalRentals: number;
    totalDivers: number;
    totalEquipment: number;
    availableEquipment: number;
    rentedEquipment: number;
    totalRevenue: number;
}

interface RecentRental {
    id: number;
    diver_name: string;
    dive_site_name: string;
    rental_start: string;
    rental_end: string;
    total_charge: number;
}

interface DashboardProps {
    stats: DashboardStats;
    recentRentals: RecentRental[];
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        minimumFractionDigits: 2,
    }).format(amount);
};

export default function Dashboard({
    stats,
    recentRentals,
}: DashboardProps) {

    const cards = [
        {
            title: 'Total Rentals',
            value: stats.totalRentals,
            icon: '📋',
            description: 'All recorded rental transactions',
        },
        {
            title: 'Total Divers',
            value: stats.totalDivers,
            icon: '🤿',
            description: 'Registered divers',
        },
        {
            title: 'Total Equipment',
            value: stats.totalEquipment,
            icon: '🧰',
            description: 'Registered dive equipment',
        },
        {
            title: 'Available Equipment',
            value: stats.availableEquipment,
            icon: '✅',
            description: 'Equipment ready for rental',
        },
        {
            title: 'Rented Equipment',
            value: stats.rentedEquipment,
            icon: '🔵',
            description: 'Currently rented equipment',
        },
        {
            title: 'Total Revenue',
            value: formatCurrency(stats.totalRevenue),
            icon: '💰',
            description: 'Total recorded rental charges',
        },
    ];

    return (
        <>
            <Head title="Scuba Diving Resort Dashboard" />

            <main className="min-h-screen bg-gray-100 p-5 md:p-8">

                <div className="mx-auto max-w-7xl">

                    {/* Dashboard Header */}
                    <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                        <div>
                            <h1 className="text-3xl font-bold text-blue-900 md:text-4xl">
                                Scuba Diving Resort
                            </h1>

                            <p className="mt-2 text-gray-600">
                                Equipment Rental Management Dashboard
                            </p>
                        </div>

                        <Link
                            href="/rentals/create"
                            className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            + Add New Rental
                        </Link>

                    </header>

                    {/* Statistics Cards */}
                    <section className="mb-8">

                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-blue-900">
                                Dashboard Overview
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Live statistics from your rental database
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {cards.map((card) => (

                                <div
                                    key={card.title}
                                    className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >

                                    <div className="flex items-center justify-between">

                                        <div>
                                            <p className="text-sm font-medium text-gray-500">
                                                {card.title}
                                            </p>

                                            <h3 className="mt-3 text-3xl font-bold text-blue-900">
                                                {card.value}
                                            </h3>
                                        </div>

                                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                                            {card.icon}
                                        </div>

                                    </div>

                                    <p className="mt-4 text-sm text-gray-500">
                                        {card.description}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>

                    {/* Quick Actions */}
                    <section className="mb-8">

                        <h2 className="mb-5 text-xl font-bold text-blue-900">
                            Quick Actions
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-2">

                            <Link
                                href="/rentals"
                                className="rounded-xl bg-blue-900 p-5 text-white shadow-sm transition hover:bg-blue-800"
                            >
                                <h3 className="text-lg font-bold">
                                    🤿 Equipment Rentals
                                </h3>

                                <p className="mt-2 text-sm text-blue-100">
                                    View and manage all rental transactions.
                                </p>

                                <p className="mt-4 font-semibold">
                                    Manage Rentals →
                                </p>
                            </Link>

                            <Link
                                href="/rentals/create"
                                className="rounded-xl bg-blue-600 p-5 text-white shadow-sm transition hover:bg-blue-700"
                            >
                                <h3 className="text-lg font-bold">
                                    ➕ Create New Rental
                                </h3>

                                <p className="mt-2 text-sm text-blue-100">
                                    Register a diver and select available equipment.
                                </p>

                                <p className="mt-4 font-semibold">
                                    Add New Rental →
                                </p>
                            </Link>

                        </div>

                    </section>

                    {/* Recent Rental Transactions */}
                    <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

                        <div className="flex flex-col justify-between gap-3 border-b p-6 sm:flex-row sm:items-center">

                            <div>
                                <h2 className="text-xl font-bold text-blue-900">
                                    Recent Rental Transactions
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Your five most recent rental records
                                </p>
                            </div>

                            <Link
                                href="/rentals"
                                className="font-semibold text-blue-600 hover:text-blue-800"
                            >
                                View All Rentals →
                            </Link>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[850px] text-left">

                                <thead className="bg-blue-900 text-white">
                                    <tr>
                                        <th className="p-4">Rental ID</th>
                                        <th className="p-4">Diver</th>
                                        <th className="p-4">Dive Site</th>
                                        <th className="p-4">Start Date</th>
                                        <th className="p-4">End Date</th>
                                        <th className="p-4">Total Charge</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {recentRentals.length > 0 ? (

                                        recentRentals.map((rental) => (

                                            <tr
                                                key={rental.id}
                                                className="border-b transition hover:bg-gray-50"
                                            >

                                                <td className="p-4 font-semibold text-blue-900">
                                                    #{rental.id}
                                                </td>

                                                <td className="p-4 text-gray-700">
                                                    {rental.diver_name}
                                                </td>

                                                <td className="p-4 text-gray-700">
                                                    {rental.dive_site_name}
                                                </td>

                                                <td className="p-4 text-gray-700">
                                                    {rental.rental_start}
                                                </td>

                                                <td className="p-4 text-gray-700">
                                                    {rental.rental_end}
                                                </td>

                                                <td className="p-4 font-semibold text-blue-800">
                                                    {formatCurrency(rental.total_charge)}
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="p-8 text-center text-gray-500"
                                            >
                                                No rental transactions available yet.
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                    {/* Footer */}
                    <footer className="py-6 text-center text-sm text-gray-500">
                        Scuba Diving Resort Equipment Rental Management System
                    </footer>

                </div>

            </main>
        </>
    );
}
