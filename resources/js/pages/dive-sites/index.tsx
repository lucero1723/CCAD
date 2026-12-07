
import { Head, Link, router } from '@inertiajs/react';

interface DiveSite {
    id: number;
    site_name: string;
    minimum_certification_level: number;
    required_max_depth: string | number;
}

interface Props {
    diveSites: {
        data: DiveSite[];
        links: { url: string | null; label: string; active: boolean }[];
    };
}

function certificationName(level: number) {
    const levels: Record<number, string> = {
        1: 'Open Water',
        2: 'Advanced Open Water',
        3: 'Rescue Diver',
    };

    return levels[level] ?? 'Unknown';
}

export default function Index({ diveSites }: Props) {
    function deleteSite(id: number) {
        if (confirm('Are you sure you want to delete this dive site?')) {
            router.delete(`/dive-sites/${id}`);
        }
    }

    return (
        <>
            <Head title="Manage Dive Sites" />

            <main className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Manage Dive Sites
                            </h1>
                            <p className="text-gray-600">
                                Manage registered diving locations.
                            </p>
                        </div>

                        <Link
                            href="/dive-sites/create"
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            + Add Dive Site
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-xl bg-white shadow">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4">Site Name</th>
                                    <th className="p-4">Minimum Certification</th>
                                    <th className="p-4">Maximum Depth</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {diveSites.data.length > 0 ? (
                                    diveSites.data.map((site) => (
                                        <tr key={site.id} className="border-t">
                                            <td className="p-4">{site.site_name}</td>
                                            <td className="p-4">
                                                {certificationName(Number(site.minimum_certification_level))}
                                            </td>
                                            <td className="p-4">
                                                {site.required_max_depth} meters
                                            </td>
                                            <td className="space-x-3 p-4">
                                                <Link
                                                    href={`/dive-sites/${site.id}/edit`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => deleteSite(site.id)}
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
                                            No dive sites registered yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {diveSites.links.map((link, index) => (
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
