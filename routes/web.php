<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\EquipmentRentalController;
use App\Http\Controllers\DiveEquipmentController;

use App\Models\Diver;
use App\Models\DiveEquipment;
use App\Models\EquipmentRental;

// Homepage
Route::get('/', function () {
    return redirect()->route('dashboard');
});

// Dynamic React Dashboard
Route::get('/dashboard', function () {

    // Recent rental transactions
    $recentRentals = EquipmentRental::with([
        'diver',
        'diveSite',
    ])
        ->latest()
        ->take(5)
        ->get()
        ->map(function ($rental) {
            return [
                'id' => $rental->id,

                'diver_name' =>
                    $rental->diver->diver_name ?? 'N/A',

                'dive_site_name' =>
                    $rental->diveSite->site_name ?? 'N/A',

                'rental_start' =>
                    $rental->rental_start?->format('M d, Y') ?? 'N/A',

                'rental_end' =>
                    $rental->rental_end?->format('M d, Y') ?? 'N/A',

                'total_charge' =>
                    (float) $rental->total_charge,
            ];
        });

    // Dashboard statistics from MySQL
    $stats = [
        'totalRentals' =>
            EquipmentRental::count(),

        'totalDivers' =>
            Diver::count(),

        'totalEquipment' =>
            DiveEquipment::count(),

        'availableEquipment' =>
            DiveEquipment::where('status', 'available')->count(),

        'rentedEquipment' =>
            DiveEquipment::where('status', 'rented')->count(),

        'totalRevenue' =>
            (float) EquipmentRental::sum('total_charge'),
    ];

    return Inertia::render('dashboard', [
        'stats' => $stats,
        'recentRentals' => $recentRentals,
    ]);

})->name('dashboard');

// Equipment Rental Management
Route::resource('rentals', EquipmentRentalController::class)
    ->only(['index', 'create', 'store', 'destroy']);

// Dive Equipment Management
Route::resource('equipment', DiveEquipmentController::class)
    ->only(['index', 'create', 'store', 'update']);

require __DIR__.'/auth.php';
