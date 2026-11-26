<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEquipmentRentalRequest;
use App\Models\EquipmentRental;
use App\Models\Diver;
use App\Models\DiveSite;
use App\Models\DiveEquipment;
use App\Services\EquipmentRentalService;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EquipmentRentalController extends Controller
{
    protected EquipmentRentalService $rentalService;

    public function __construct(EquipmentRentalService $rentalService)
    {
        $this->rentalService = $rentalService;
    }

    /**
     * Display all equipment rentals.
     */
    public function index()
    {
        $rentals = EquipmentRental::with([
            'diver',
            'diveSite',
        ])
            ->latest()
            ->paginate(10)
            ->through(function ($rental) {
                return [
                    'id' => $rental->id,
                    'diver_name' => $rental->diver->diver_name ?? 'N/A',
                    'dive_site_name' => $rental->diveSite->site_name ?? 'N/A',
                    'rental_start' => (string) $rental->rental_start,
                    'rental_end' => (string) $rental->rental_end,
                    'total_charge' => (float) $rental->total_charge,
                ];
            });

        return Inertia::render('rentals/index', [
            'rentals' => $rentals,
        ]);
    }

    /**
     * Display the React create rental page.
     */
    public function create()
    {
        $divers = Diver::orderBy('diver_name')
            ->get([
                'id',
                'diver_name',
                'certification_level',
            ]);

        $diveSites = DiveSite::orderBy('site_name')
            ->get([
                'id',
                'site_name',
                'required_max_depth',
            ]);

        $equipment = DiveEquipment::where('status', 'available')
            ->orderBy('gear_item_name')
            ->get([
                'id',
                'gear_item_name',
                'gear_serial',
                'daily_fee',
            ]);

        return Inertia::render('rentals/create', [
            'divers' => $divers,
            'diveSites' => $diveSites,
            'equipment' => $equipment,
        ]);
    }

    /**
     * Store a new equipment rental.
     */
    public function store(StoreEquipmentRentalRequest $request)
    {
        $this->rentalService->createRental(
            $request->validated()
        );

        return redirect()
            ->route('rentals.index')
            ->with('success', 'Rental created successfully!');
    }

    /**
     * Delete an equipment rental.
     */
    public function destroy(EquipmentRental $rental)
    {
        DB::transaction(function () use ($rental) {

            $rental->load('rentalItems.equipment');

            foreach ($rental->rentalItems as $rentalItem) {
                if ($rentalItem->equipment) {
                    $rentalItem->equipment->update([
                        'status' => 'available',
                    ]);
                }
            }

            $rental->delete();
        });

        return redirect()
            ->route('rentals.index')
            ->with('success', 'Rental deleted successfully!');
    }
}
