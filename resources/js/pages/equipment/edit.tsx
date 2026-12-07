import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { ArrowLeft, Package, Save } from 'lucide-react';

interface Equipment {
    id: number;
    gear_item_name: string;
    gear_serial: string;
    daily_fee: string | number;
    status: 'available' | 'rented' | 'maintenance';
}

interface Props {
    equipment: Equipment;
}

interface EquipmentForm {
    gear_item_name: string;
    gear_serial: string;
    daily_fee: string;
    status: string;
}

export default function EditEquipment({ equipment }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Dive Equipment',
            href: '/equipment',
        },
        {
            title: 'Edit Equipment',
            href: `/equipment/${equipment.id}/edit`,
        },
    ];

    const { data, setData, put, processing, errors } =
        useForm<EquipmentForm>({
            gear_item_name: equipment.gear_item_name ?? '',
            gear_serial: equipment.gear_serial ?? '',
            daily_fee: String(equipment.daily_fee ?? ''),
            status: equipment.status ?? 'available',
        });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        put(`/equipment/${equipment.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Dive Equipment" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">

                {/* Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Edit Dive Equipment
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Update the information of your diving equipment.
                        </p>
                    </div>

                    <Link
                        href="/equipment"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                    >
                        <ArrowLeft size={17} />
                        Back to Equipment
                    </Link>
                </div>

                {/* Equipment Information */}
                <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-xl border bg-card shadow-sm">

                    <div className="flex items-center gap-3 border-b p-5">
                        <div className="rounded-lg bg-primary/10 p-3 text-primary">
                            <Package size={24} />
                        </div>

                        <div>
                            <h2 className="font-semibold">
                                Equipment Information
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Equipment ID: #{equipment.id}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 p-5">

                        {/* Equipment Name */}
                        <div className="space-y-2">
                            <label
                                htmlFor="gear_item_name"
                                className="text-sm font-medium"
                            >
                                Equipment Name <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="gear_item_name"
                                type="text"
                                value={data.gear_item_name}
                                onChange={(e) =>
                                    setData('gear_item_name', e.target.value)
                                }
                                placeholder="Enter equipment name"
                                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                            />

                            {errors.gear_item_name && (
                                <p className="text-sm text-red-500">
                                    {errors.gear_item_name}
                                </p>
                            )}
                        </div>

                        {/* Serial Number */}
                        <div className="space-y-2">
                            <label
                                htmlFor="gear_serial"
                                className="text-sm font-medium"
                            >
                                Serial Number <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="gear_serial"
                                type="text"
                                value={data.gear_serial}
                                onChange={(e) =>
                                    setData('gear_serial', e.target.value)
                                }
                                placeholder="Enter serial number"
                                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                            />

                            {errors.gear_serial && (
                                <p className="text-sm text-red-500">
                                    {errors.gear_serial}
                                </p>
                            )}
                        </div>

                        {/* Daily Fee */}
                        <div className="space-y-2">
                            <label
                                htmlFor="daily_fee"
                                className="text-sm font-medium"
                            >
                                Daily Rental Fee (PHP) <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="daily_fee"
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.daily_fee}
                                onChange={(e) =>
                                    setData('daily_fee', e.target.value)
                                }
                                placeholder="Enter daily rental fee"
                                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                            />

                            {errors.daily_fee && (
                                <p className="text-sm text-red-500">
                                    {errors.daily_fee}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div className="space-y-2">
                            <label
                                htmlFor="status"
                                className="text-sm font-medium"
                            >
                                Equipment Status <span className="text-red-500">*</span>
                            </label>

                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="available">Available</option>
                                <option value="rented">Rented</option>
                                <option value="maintenance">Maintenance</option>
                            </select>

                            {errors.status && (
                                <p className="text-sm text-red-500">
                                    {errors.status}
                                </p>
                            )}

                            <p className="text-xs text-muted-foreground">
                                Equipment currently assigned to an active rental
                                should not be marked available manually.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t pt-5 sm:flex-row">
                            <Link
                                href="/equipment"
                                className="rounded-lg border px-5 py-2.5 text-center text-sm font-medium hover:bg-muted"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Save size={17} />
                                {processing ? 'Updating...' : 'Update Equipment'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
