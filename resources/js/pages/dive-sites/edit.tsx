
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface DiveSite {
    id: number;
    site_name: string;
    minimum_certification_level: number;
    required_max_depth: string | number;
}

interface Props {
    diveSite: DiveSite;
}

export default function Edit({ diveSite }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        site_name: diveSite.site_name,
        minimum_certification_level: String(diveSite.minimum_certification_level),
        required_max_depth: String(diveSite.required_max_depth),
    });

    function submit(e: FormEvent) {
        e.preventDefault();

        put(`/dive-sites/${diveSite.id}`);
    }

    return (
        <>
            <Head title="Edit Dive Site" />

            <main className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
                    <h1 className="mb-2 text-2xl font-bold">Edit Dive Site</h1>

                    <p className="mb-6 text-gray-600">
                        Update the dive site information.
                    </p>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="mb-1 block font-medium">
                                Dive Site Name
                            </label>

                            <input
                                value={data.site_name}
                                onChange={(e) => setData('site_name', e.target.value)}
                                className="w-full rounded-lg border p-3"
                                required
                            />

                            {errors.site_name && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.site_name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">
                                Minimum Certification
                            </label>

                            <select
                                value={data.minimum_certification_level}
                                onChange={(e) =>
                                    setData('minimum_certification_level', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                required
                            >
                                <option value="1">Open Water</option>
                                <option value="2">Advanced Open Water</option>
                                <option value="3">Rescue Diver</option>
                            </select>

                            {errors.minimum_certification_level && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.minimum_certification_level}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">
                                Maximum Depth (meters)
                            </label>

                            <input
                                type="number"
                                step="0.01"
                                min="1"
                                max="999.99"
                                value={data.required_max_depth}
                                onChange={(e) =>
                                    setData('required_max_depth', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                required
                            />

                            {errors.required_max_depth && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.required_max_depth}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Dive Site'}
                            </button>

                            <Link
                                href="/dive-sites"
                                className="rounded-lg border px-5 py-3"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}
