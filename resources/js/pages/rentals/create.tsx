
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

interface Diver {
    id: number;
    diver_name: string;
    certification_level: string;
}

interface DiveSite {
    id: number;
    site_name: string;
    required_max_depth: number;
}

interface Equipment {
    id: number;
    gear_item_name: string;
    gear_serial: string;
    daily_fee: number | string;
}

interface Props {
    divers: Diver[];
    diveSites: DiveSite[];
    equipment: Equipment[];
}

interface RentalForm {
    diver_id: string;
    dive_site_id: string;
    rental_start: string;
    rental_end: string;
    items: {
        dive_equipment_id: number;
    }[];
}

export default function CreateRental({
    divers,
    diveSites,
    equipment,
}: Props) {

    const { data, setData, post, processing, errors } = useForm<RentalForm>({
        diver_id: '',
        dive_site_id: '',
        rental_start: '',
        rental_end: '',
        items: [],
    });

    const toggleEquipment = (id: number, checked: boolean) => {

        if (checked) {
            setData('items', [
                ...data.items,
                { dive_equipment_id: id },
            ]);
        } else {
            setData(
                'items',
                data.items.filter(
                    (item) => item.dive_equipment_id !== id
                )
            );
        }
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/rentals', {
            preserveScroll: true,
        });
    };

    const validationErrors = Object.entries(errors);

    return (
        <>
            <Head title="Create Equipment Rental" />

            <div className="min-h-screen bg-slate-100 px-4 py-10">

                <div className="mx-auto max-w-3xl">

                    <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">

                        {/* Header */}
                        <div className="mb-6">

                            <h1 className="text-2xl font-bold text-blue-800">
                                Create Equipment Rental
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Enter the rental details and select the equipment.
                            </p>

                        </div>

                        {/* Validation Errors */}
                        {validationErrors.length > 0 && (
                            <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">

                                <ul className="list-disc space-y-1 pl-5">
                                    {validationErrors.map(([field, message]) => (
                                        <li key={field}>
                                            {String(message)}
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        )}

                        <form onSubmit={submit}>

                            {/* Select Diver */}
                            <div className="mb-5">

                                <label className="mb-2 block font-semibold">
                                    Select Diver
                                </label>

                                <select
                                    value={data.diver_id}
                                    onChange={(event) =>
                                        setData('diver_id', event.target.value)
                                    }
                                    required
                                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                                >

                                    <option value="">Choose Diver</option>

                                    {divers.map((diver) => (
                                        <option
                                            key={diver.id}
                                            value={diver.id}
                                        >
                                            {diver.diver_name}
                                            {' '}({diver.certification_level})
                                        </option>
                                    ))}

                                </select>

                            </div>

                            {/* Select Dive Site */}
                            <div className="mb-5">

                                <label className="mb-2 block font-semibold">
                                    Select Dive Site
                                </label>

                                <select
                                    value={data.dive_site_id}
                                    onChange={(event) =>
                                        setData('dive_site_id', event.target.value)
                                    }
                                    required
                                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                                >

                                    <option value="">Choose Dive Site</option>

                                    {diveSites.map((site) => (
                                        <option
                                            key={site.id}
                                            value={site.id}
                                        >
                                            {site.site_name}
                                            {' '}({site.required_max_depth} meters)
                                        </option>
                                    ))}

                                </select>

                            </div>

                            {/* Rental Dates */}
                            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div>

                                    <label className="mb-2 block font-semibold">
                                        Rental Start
                                    </label>

                                    <input
                                        type="date"
                                        value={data.rental_start}
                                        onChange={(event) =>
                                            setData('rental_start', event.target.value)
                                        }
                                        required
                                        className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                                    />

                                </div>

                                <div>

                                    <label className="mb-2 block font-semibold">
                                        Rental End
                                    </label>

                                    <input
                                        type="date"
                                        value={data.rental_end}
                                        onChange={(event) =>
                                            setData('rental_end', event.target.value)
                                        }
                                        required
                                        className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                                    />

                                </div>

                            </div>

                            {/* Available Equipment */}
                            <div className="mb-6">

                                <h2 className="mb-3 text-lg font-bold text-blue-800">
                                    Available Equipment
                                </h2>

                                {equipment.length > 0 ? (

                                    equipment.map((item) => {

                                        const selected = data.items.some(
                                            (selectedItem) =>
                                                selectedItem.dive_equipment_id === item.id
                                        );

                                        return (

                                            <label
                                                key={item.id}
                                                className="mb-3 flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 transition hover:bg-blue-50"
                                            >

                                                <div className="flex items-center gap-3">

                                                    <input
                                                        type="checkbox"
                                                        checked={selected}
                                                        onChange={(event) =>
                                                            toggleEquipment(
                                                                item.id,
                                                                event.target.checked
                                                            )
                                                        }
                                                        className="h-4 w-4 accent-blue-600"
                                                    />

                                                    <div>

                                                        <p className="font-semibold">
                                                            {item.gear_item_name}
                                                        </p>

                                                        <p className="text-sm text-gray-500">
                                                            Serial: {item.gear_serial}
                                                        </p>

                                                    </div>

                                                </div>

                                                <span className="whitespace-nowrap font-semibold text-blue-700">
                                                    ₱{Number(item.daily_fee).toFixed(2)}/day
                                                </span>

                                            </label>

                                        );
                                    })

                                ) : (

                                    <p className="rounded-lg bg-gray-100 p-4 text-gray-500">
                                        No available equipment at the moment.
                                    </p>

                                )}

                            </div>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-3">

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Save Rental'}
                                </button>

                                <Link
                                    href="/rentals"
                                    className="rounded-lg bg-gray-200 px-6 py-3 hover:bg-gray-300"
                                >
                                    Cancel
                                </Link>

                            </div>

                        </form>

                    </div>

                </div>

            </div>
        </>
    );
}
