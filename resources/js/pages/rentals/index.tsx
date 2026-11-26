
import { Head, Link, router } from '@inertiajs/react';

interface Rental {
    id: number;
    diver_name: string;
    dive_site_name: string;
    rental_start: string;
    rental_end: string;
    total_charge: number | string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface RentalPagination {
    data: Rental[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
}

interface Props {
    rentals: RentalPagination;
}

const formatDate = (date: string) => {
    return date ? date.slice(0, 10) : 'N/A';
};

const formatCurrency = (amount: number | string) => {
    return Number(amount).toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

export default function RentalIndex({ rentals }: Props) {

    const deleteRental = (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this rental?'
        );

        if (confirmed) {
            router.delete(`/rentals/${id}`, {
                preserveScroll: true,
            });
        }
    };

    return (
        <>
            <Head title="Equipment Rental Management" />

            <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-6">

                <div className="mx-auto max-w-7xl">

                    {/* Header */}
                    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                        <div>
                            <h1 className="text-3xl font-bold text-blue-900">
                                Scuba Diving Resort
                            </h1>

                            <p className="text-gray-600">
                                Equipment Rental Management System
                            </p>

                            <Link
                                href="/dashboard"
                                className="mt-2 inline-block text-sm font-medium text-blue-700 hover:underline"
                            >
                                Go to Dashboard
                            </Link>
                        </div>

                        <Link
                            href="/rentals/create"
                            className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
                        >
                            + Add New Rental
                        </Link>

                    </div>

                    {/* Rental Table */}
                    <div className="overflow-hidden rounded-xl bg-white shadow-sm">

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
                                        <th className="p-4">Action</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {rentals.data.length > 0 ? (

                                        rentals.data.map((rental) => (

                                            <tr
                                                key={rental.id}
                                                className="border-b transition hover:bg-gray-50"
                                            >

                                                <td className="p-4 font-medium">
                                                    {rental.id}
                                                </td>

                                                <td className="p-4">
                                                    {rental.diver_name}
                                                </td>

                                                <td className="p-4">
                                                    {rental.dive_site_name}
                                                </td>

                                                <td className="p-4">
                                                    {formatDate(rental.rental_start)}
                                                </td>

                                                <td className="p-4">
                                                    {formatDate(rental.rental_end)}
                                                </td>

                                                <td className="p-4 font-semibold text-blue-800">
                                                    ₱{formatCurrency(rental.total_charge)}
                                                </td>

                                                <td className="p-4">

                                                    <button
                                                        type="button"
                                                        onClick={() => deleteRental(rental.id)}
                                                        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="p-8 text-center text-gray-500"
                                            >
                                                No equipment rentals found.
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                        {/* Pagination */}
                        <div className="flex flex-wrap items-center justify-between gap-4 p-4">

                            <p className="text-sm text-gray-500">
                                Showing {rentals.from ?? 0} to {rentals.to ?? 0}
                                {' '}of {rentals.total} rentals
                            </p>

                            <div className="flex flex-wrap gap-1">

                                {rentals.links.map((link, index) => {

                                    const label = link.label
                                        .replace('&laquo;', '«')
                                        .replace('&raquo;', '»');

                                    return link.url ? (

                                        <Link
                                            key={index}
                                            href={link.url}
                                            preserveScroll
                                            className={`rounded-md border px-3 py-2 text-sm ${
                                                link.active
                                                    ? 'border-blue-700 bg-blue-700 text-white'
                                                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
                                            }`}
                                        >
                                            {label}
                                        </Link>

                                    ) : (

                                        <span
                                            key={index}
                                            className="cursor-not-allowed rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                        >
                                            {label}
                                        </span>

                                    );
                                })}

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}
