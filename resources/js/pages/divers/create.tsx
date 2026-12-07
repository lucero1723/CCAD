import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        diver_name: '',
        certification_level: 'Open Water',
        cert_number: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/divers');
    }

    return (
        <>
            <Head title="Add Diver" />

            <main className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
                    <h1 className="mb-2 text-2xl font-bold">Add New Diver</h1>
                    <p className="mb-6 text-gray-600">
                        Enter the diver's information below.
                    </p>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="mb-1 block font-medium">Diver Name</label>
                            <input
                                value={data.diver_name}
                                onChange={(e) => setData('diver_name', e.target.value)}
                                className="w-full rounded-lg border p-3"
                                placeholder="Enter full name"
                                required
                            />
                            {errors.diver_name && (
                                <p className="mt-1 text-sm text-red-600">{errors.diver_name}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">
                                Certification Level
                            </label>
                            <select
                                value={data.certification_level}
                                onChange={(e) => setData('certification_level', e.target.value)}
                                className="w-full rounded-lg border p-3"
                                required
                            >
                                <option value="Open Water">Open Water</option>
                                <option value="Advanced Open Water">Advanced Open Water</option>
                                <option value="Rescue Diver">Rescue Diver</option>
                            </select>
                            {errors.certification_level && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.certification_level}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">
                                Certificate Number
                            </label>
                            <input
                                value={data.cert_number}
                                onChange={(e) => setData('cert_number', e.target.value)}
                                className="w-full rounded-lg border p-3"
                                placeholder="Enter certificate number"
                                required
                            />
                            {errors.cert_number && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.cert_number}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Diver'}
                            </button>

                            <Link
                                href="/divers"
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
