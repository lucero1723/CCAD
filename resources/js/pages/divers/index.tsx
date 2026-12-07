import { Head, Link, router } from '@inertiajs/react';

interface Diver {
    id: number;
    diver_name: string;
    certification_level: string;
    cert_number: string;
}

interface Props {
    divers: {
        data: Diver[];
        links: { url: string | null; label: string; active: boolean }[];
    };
}

export default function Index({ divers }: Props) {
    function deleteDiver(id: number) {
        if (confirm('Are you sure you want to delete this diver?')) {
            router.delete(`/divers/${id}`);
        }
    }

    return (
        <>
            <Head title="Manage Divers" />

            <main className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Manage Divers
                            </h1>
                            <p className="text-gray-600">
                                Manage registered divers.
                            </p>
                        </div>

                        <Link
                            href="/divers/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            + Add Diver
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-xl bg-white shadow">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Certification</th>
                                    <th className="p-4">Certificate Number</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {divers.data.length > 0 ? (
                                    divers.data.map((diver) => (
                                        <tr key={diver.id} className="border-t">
                                            <td className="p-4">{diver.diver_name}</td>
                                            <td className="p-4">
                                                {diver.certification_level}
                                            </td>
                                            <td className="p-4">{diver.cert_number}</td>
                                            <td className="space-x-3 p-4">
                                                <Link
                                                    href={`/divers/${diver.id}/edit`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => deleteDiver(diver.id)}
                                                    className="text-red-600 hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="p-6 text-center text-gray-500">
                                            No divers registered yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {divers.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url ?? '#'}
                                className={`rounded border px-3 py-2 ${
                                    link.active
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-700'
                                } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>

                    <Link href="/dashboard" className="mt-6 inline-block text-blue-600">
                        ← Back to Dashboard
                    </Link>
                </div>
            </main>
        </>
    );
}
