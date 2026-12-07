import { Head, Link, router } from '@inertiajs/react';

interface Rental {
    id: number;
    diver_name: string;
    dive_site_name: string;
    rental_start: string;
    rental_end: string;
    total_charge: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    rentals: {
        data: Rental[];
        links: PaginationLink[];
    };
}

export default function Index({ rentals }: Props) {
    function deleteRental(id: number) {
        if (confirm('Are you sure you want to delete this rental?')) {
            router.delete(`/rentals/${id}`);
        }
    }

    return (
        <>
            <Head title="Equipment Rentals" />

            <main className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Equipment Rentals</h1>
                            <p className="text-gray-600">View and manage rental transactions.</p>
                        </div>

                        <Link href="/rentals/create" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                            + Add Rental
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-xl bg-white shadow">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4">Rental</th>
                                    <th className="p-4">Diver</th>
                                    <th className="p-4">Dive Site</th>
                                    <th className="p-4">Start Date</th>
                                    <th className="p-4">End Date</th>
                                    <th className="p-4">Total Charge</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {rentals.data.length > 0 ? (
                                    rentals.data.map((rental) => (
                                        <tr key={rental.id} className="border-t">
                                            <td className="p-4">#{rental.id}</td>
                                            <td className="p-4">{rental.diver_name}</td>
                                            <td className="p-4">{rental.dive_site_name}</td>
                                            <td className="p-4">{rental.rental_start}</td>
                                            <td className="p-4">{rental.rental_end}</td>
                                            <td className="p-4">₱{rental.total_charge.toFixed(2)}</td>
                                            <td className="p-4">
                                                <button
                                                    type="button"
                                                    onClick={() => deleteRental(rental.id)}
                                                    className="text-red-600 hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="p-6 text-center text-gray-500">
                                            No rental transactions yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {rentals.links.map((link, index) => (
                            <Link
                                key={`${link.label}-${index}`}
                                href={link.url ?? '#'}
                                className={`rounded border px-3 py-2 ${
                                    link.active ? 'bg-blue-600 text-white' : 'bg-white'
                                } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>

                    <Link href="/dashboard" className="mt-6 inline-block text-blue-600 hover:underline">
                        ← Back to Dashboard
                    </Link>
                </div>
            </main>
        </>
    );
}
