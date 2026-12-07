import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import {
    Plus,
    Pencil,
    Trash2,
    Package,
    Search,
} from 'lucide-react';
import { useState } from 'react';

interface Equipment {
    id: number;
    gear_item_name: string;
    gear_serial: string;
    daily_fee: string | number;
    status: 'available' | 'rented' | 'maintenance';
    created_at: string;
}

interface Props {
    equipment: Equipment[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Dive Equipment',
        href: '/equipment',
    },
];

export default function EquipmentIndex({ equipment = [] }: Props) {
    const [search, setSearch] = useState('');

    const filteredEquipment = equipment.filter((item) =>
        item.gear_item_name.toLowerCase().includes(search.toLowerCase()) ||
        item.gear_serial.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (item: Equipment) => {
        if (!confirm(`Are you sure you want to delete ${item.gear_item_name}?`)) {
            return;
        }

        router.delete(`/equipment/${item.id}`);
    };

    const formatCurrency = (amount: string | number) =>
        new Intl.NumberFormat('en-PH', {
            style: 'currency',
            currency: 'PHP',
        }).format(Number(amount));

    const statusStyle = (status: Equipment['status']) => {
        switch (status) {
            case 'available':
                return 'bg-green-100 text-green-700';
            case 'rented':
                return 'bg-blue-100 text-blue-700';
            case 'maintenance':
                return 'bg-yellow-100 text-yellow-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dive Equipment" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dive Equipment
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage your resort's diving equipment and rental fees.
                        </p>
                    </div>

                    <Link
                        href="/equipment/create"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus size={18} />
                        Add Equipment
                    </Link>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Total Equipment
                            </p>
                            <Package className="text-muted-foreground" size={20} />
                        </div>
                        <h2 className="mt-3 text-2xl font-bold">
                            {equipment.length}
                        </h2>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Available
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-green-600">
                            {equipment.filter(item => item.status === 'available').length}
                        </h2>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Rented
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-blue-600">
                            {equipment.filter(item => item.status === 'rented').length}
                        </h2>
                    </div>

                    <div className="rounded-xl border bg-card p-5">
                        <p className="text-sm text-muted-foreground">
                            Maintenance
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-yellow-600">
                            {equipment.filter(item => item.status === 'maintenance').length}
                        </h2>
                    </div>
                </div>

                {/* Equipment Table */}
                <div className="overflow-hidden rounded-xl border bg-card">

                    <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold">
                                Equipment Inventory
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                View and manage registered equipment.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                size={17}
                            />
                            <input
                                type="text"
                                placeholder="Search equipment..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-lg border bg-background py-2 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="px-5 py-4 font-medium">Equipment</th>
                                    <th className="px-5 py-4 font-medium">Serial Number</th>
                                    <th className="px-5 py-4 font-medium">Daily Fee</th>
                                    <th className="px-5 py-4 font-medium">Status</th>
                                    <th className="px-5 py-4 text-right font-medium">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {filteredEquipment.length > 0 ? (
                                    filteredEquipment.map((item) => (
                                        <tr key={item.id} className="hover:bg-muted/30">
                                            <td className="px-5 py-4 font-medium">
                                                {item.gear_item_name}
                                            </td>

                                            <td className="px-5 py-4 text-muted-foreground">
                                                {item.gear_serial}
                                            </td>

                                            <td className="px-5 py-4 font-medium">
                                                {formatCurrency(item.daily_fee)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Link
                                                        href={`/equipment/${item.id}/edit`}
                                                        className="rounded-lg border p-2 text-blue-600 hover:bg-blue-50"
                                                        title="Edit equipment"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(item)}
                                                        className="rounded-lg border p-2 text-red-600 hover:bg-red-50"
                                                        title="Delete equipment"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-5 py-12 text-center text-muted-foreground"
                                        >
                                            {search
                                                ? 'No matching equipment found.'
                                                : 'No equipment registered yet. Click Add Equipment to get started.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t px-5 py-3 text-xs text-muted-foreground">
                        Showing {filteredEquipment.length} of {equipment.length} equipment records
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
