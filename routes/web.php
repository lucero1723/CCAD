<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\DiveEquipmentController;
use App\Http\Controllers\EquipmentRentalController;
use App\Http\Controllers\DiverController;
use App\Http\Controllers\DiveSiteController;

use App\Models\Diver;
use App\Models\DiveEquipment;
use App\Models\EquipmentRental;


/*
|--------------------------------------------------------------------------
| Public Homepage
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('home');
})->name('home');


/*
|--------------------------------------------------------------------------
| Protected Admin Pages
|--------------------------------------------------------------------------
*/

Route::middleware(['auth'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    Route::get('/dashboard', function () {

        // Dashboard Statistics
        $stats = [
            'totalRentals' => EquipmentRental::count(),

            'totalDivers' => Diver::count(),

            'totalEquipment' => DiveEquipment::count(),

            'availableEquipment' => DiveEquipment::where(
                'status',
                'available'
            )->count(),

            'rentedEquipment' => DiveEquipment::where(
                'status',
                'rented'
            )->count(),

            'totalRevenue' => EquipmentRental::sum('total_charge'),
        ];

        // Get the five most recently created rentals
        $recentRentals = EquipmentRental::with([
            'diver',
            'diveSite',
        ])
            ->latest()
            ->take(5)
            ->get();

        // Send data to React Dashboard
        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentRentals' => $recentRentals,
        ]);

    })->name('dashboard');


    /*
    |--------------------------------------------------------------------------
    | Diver Management
    |--------------------------------------------------------------------------
    */

    Route::resource('divers', DiverController::class);


    /*
    |--------------------------------------------------------------------------
    | Dive Site Management
    |--------------------------------------------------------------------------
    */

    Route::resource('dive-sites', DiveSiteController::class);


    /*
    |--------------------------------------------------------------------------
    | Equipment Management
    |--------------------------------------------------------------------------
    */

    Route::resource('equipment', DiveEquipmentController::class);


    /*
    |--------------------------------------------------------------------------
    | Equipment Rental Management
    |--------------------------------------------------------------------------
    */

    Route::get('/rentals', [EquipmentRentalController::class, 'index'])
        ->name('rentals.index');

    Route::get('/rentals/create', [EquipmentRentalController::class, 'create'])
        ->name('rentals.create');

    Route::post('/rentals', [EquipmentRentalController::class, 'store'])
        ->name('rentals.store');

    Route::delete('/rentals/{rental}', [EquipmentRentalController::class, 'destroy'])
        ->name('rentals.destroy');


    /*
    |--------------------------------------------------------------------------
    | Settings Management
    |--------------------------------------------------------------------------
    */

    Route::get('/settings/profile', function () {
        return Inertia::render('settings/profile');
    })->name('settings.profile');

    Route::get('/settings/password', function () {
        return Inertia::render('settings/password');
    })->name('settings.password');

    Route::get('/settings/appearance', function () {
        return Inertia::render('settings/appearance');
    })->name('settings.appearance');

});


/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

require __DIR__.'/auth.php';
