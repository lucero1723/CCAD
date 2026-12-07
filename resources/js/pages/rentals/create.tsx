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
    daily_fee: string | number;
}

interface RentalForm {
    diver_id: string;
    dive_site_id: string;
    rental_start: string;
    rental_end: string;
    items: {
        dive_equipment_id: string;
    }[];
}

interface Props {
    divers: Diver[];
    diveSites: DiveSite[];
    equipment: Equipment[];
}

export default function CreateRental({
    divers,
    diveSites,
    equipment,
}: Props) {
    const { data, setData, post, processing, errors } =
        useForm<RentalForm>({
            diver_id: '',
            dive_site_id: '',
            rental_start: '',
            rental_end: '',
            items: [],
        });

    const selectedEquipment = equipment.filter((item) =>
        data.items.some(
            (selected) =>
                Number(selected.dive_equipment_id) === item.id,
        ),
    );

    const rentalDays =
        data.rental_start && data.rental_end
            ? Math.max(
                  0,
                  Math.floor(
                      (Date.parse(data.rental_end + 'T00:00:00') -
                          Date.parse(data.rental_start + 'T00:00:00')) /
                          86400000,
                  ) + 1,
              )
            : 0;

    const totalDailyFee = selectedEquipment.reduce(
        (total, item) => total + Number(item.daily_fee),
        0,
    );

    const totalCharge = totalDailyFee * rentalDays;

    const toggleEquipment = (equipmentId: number) => {
        const alreadySelected = data.items.some(
            (item) =>
                Number(item.dive_equipment_id) === equipmentId,
        );

        if (alreadySelected) {
            setData(
                'items',
                data.items.filter(
                    (item) =>
                        Number(item.dive_equipment_id) !== equipmentId,
                ),
            );
        } else {
            setData('items', [
                ...data.items,
                { dive_equipment_id: String(equipmentId) },
            ]);
        }
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/rentals');
    };

    return (
        <>
            <Head title="Create Equipment Rental" />

            <div className="min-h-screen bg-gray-100 p-6">
                <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
                    <h1 className="mb-2 text-2xl font-bold text-blue-950">
                        Create Equipment Rental
                    </h1>

                    <p className="mb-6 text-gray-500">
                        Select a diver, dive site, rental dates, and
                        available equipment.
                    </p>

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="mb-2 block font-semibold">
                                Select Diver
                            </label>

                            <select
                                value={data.diver_id}
                                onChange={(e) =>
                                    setData('diver_id', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                required
                            >
                                <option value="">Choose a diver</option>
                                {divers.map((diver) => (
                                    <option
                                        key={diver.id}
                                        value={diver.id}
                                    >
                                        {diver.diver_name} - {diver.certification_level}
                                    </option>
                                ))}
                            </select>

                            {errors.diver_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.diver_id}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Select Dive Site
                            </label>

                            <select
                                value={data.dive_site_id}
                                onChange={(e) =>
                                    setData('dive_site_id', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                required
                            >
                                <option value="">Choose a dive site</option>
                                {diveSites.map((site) => (
                                    <option
                                        key={site.id}
                                        value={site.id}
                                    >
                                        {site.site_name} - Max depth: {site.required_max_depth} m
                                    </option>
                                ))}
                            </select>

                            {errors.dive_site_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.dive_site_id}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block font-semibold">
                                    Rental Start Date
                                </label>

                                <input
                                    type="date"
                                    value={data.rental_start}
                                    onChange={(e) =>
                                        setData('rental_start', e.target.value)
                                    }
                                    className="w-full rounded-lg border p-3"
                                    required
                                />

                                {errors.rental_start && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.rental_start}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold">
                                    Rental End Date
                                </label>

                                <input
                                    type="date"
                                    min={data.rental_start || undefined}
                                    value={data.rental_end}
                                    onChange={(e) =>
                                        setData('rental_end', e.target.value)
                                    }
                                    className="w-full rounded-lg border p-3"
                                    required
                                />

                                {errors.rental_end && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.rental_end}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <h2 className="mb-3 text-lg font-bold text-blue-950">
                                Available Equipment
                            </h2>

                            {equipment.length === 0 ? (
                                <p className="rounded-lg bg-yellow-50 p-4 text-yellow-800">
                                    No equipment is currently available.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {equipment.map((item) => (
                                        <label
                                            key={item.id}
                                            className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 hover:bg-gray-50"
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={data.items.some(
                                                        (selected) =>
                                                            Number(selected.dive_equipment_id) === item.id,
                                                    )}
                                                    onChange={() =>
                                                        toggleEquipment(item.id)
                                                    }
                                                    className="h-5 w-5"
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

                                            <p className="font-semibold text-blue-800">
                                                ₱{Number(item.daily_fee).toFixed(2)}/day
                                            </p>
                                        </label>
                                    ))}
                                </div>
                            )}

                            {errors.items && (
                                <p className="mt-2 text-sm text-red-600">
                                    {errors.items}
                                </p>
                            )}

                            {errors['items.0.dive_equipment_id'] && (
                                <p className="mt-2 text-sm text-red-600">
                                    {errors['items.0.dive_equipment_id']}
                                </p>
                            )}
                        </div>

                        <div className="rounded-lg bg-blue-50 p-5">
                            <h2 className="mb-3 text-lg font-bold text-blue-950">
                                Rental Summary
                            </h2>

                            <div className="flex justify-between py-1">
                                <span>Selected Equipment</span>
                                <span>{selectedEquipment.length}</span>
                            </div>

                            <div className="flex justify-between py-1">
                                <span>Rental Days</span>
                                <span>{rentalDays}</span>
                            </div>

                            <div className="flex justify-between py-1">
                                <span>Daily Total</span>
                                <span>₱{totalDailyFee.toFixed(2)}</span>
                            </div>

                            <div className="mt-3 flex justify-between border-t pt-3 text-lg font-bold text-blue-950">
                                <span>Total Charge</span>
                                <span>₱{totalCharge.toFixed(2)}</span>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                                The final amount is calculated and verified by the server.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={
                                    processing ||
                                    data.items.length === 0 ||
                                    !data.diver_id ||
                                    !data.dive_site_id ||
                                    !data.rental_start ||
                                    !data.rental_end ||
                                    rentalDays <= 0
                                }
                                className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                            >
                                {processing ? 'Saving Rental...' : 'Create Rental'}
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
        </>
    );
}
