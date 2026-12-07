<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\DiveEquipmentController;
use App\Http\Controllers\EquipmentRentalController;
use App\Http\Controllers\DiverController;
use App\Http\Controllers\DiveSiteController;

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
        return Inertia::render('dashboard', [
            'stats' => [
                'totalRentals' => 0,
                'totalDivers' => 0,
                'totalEquipment' => 0,
                'availableEquipment' => 0,
                'rentedEquipment' => 0,
                'totalRevenue' => 0,
            ],
            'recentRentals' => [],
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

});

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

require __DIR__.'/auth.php';
