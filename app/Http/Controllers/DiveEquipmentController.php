<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDiveEquipmentRequest;
use App\Http\Requests\UpdateDiveEquipmentRequest;
use App\Models\DiveEquipment;
use App\Models\EquipmentRentalItem;
use App\Services\DiveEquipmentService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class DiveEquipmentController extends Controller
{
    protected DiveEquipmentService $equipmentService;

    public function __construct(DiveEquipmentService $equipmentService)
    {
        $this->equipmentService = $equipmentService;
    }

    public function index(): Response
    {
        return Inertia::render('equipment/index', [
            'equipment' => $this->equipmentService->getAll()
                ->sortByDesc('id')
                ->values(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('equipment/create');
    }

    public function store(StoreDiveEquipmentRequest $request): RedirectResponse
    {
        $this->equipmentService->create($request->validated());

        return redirect()
            ->route('equipment.index')
            ->with('success', 'Equipment added successfully!');
    }

    public function show(DiveEquipment $equipment): Response
    {
        return Inertia::render('equipment/edit', [
            'equipment' => $equipment,
        ]);
    }

    public function edit(DiveEquipment $equipment): Response
    {
        return Inertia::render('equipment/edit', [
            'equipment' => $equipment,
        ]);
    }

    public function update(
        UpdateDiveEquipmentRequest $request,
        DiveEquipment $equipment
    ): RedirectResponse {
        $this->equipmentService->update(
            $equipment->id,
            $request->validated()
        );

        return redirect()
            ->route('equipment.index')
            ->with('success', 'Equipment updated successfully!');
    }

    public function destroy(DiveEquipment $equipment): RedirectResponse
    {
        $isUsed = EquipmentRentalItem::where(
            'dive_equipment_id',
            $equipment->id
        )->exists();

        if ($isUsed) {
            return back()->withErrors([
                'equipment' => 'This equipment is linked to a rental record and cannot be deleted.',
            ]);
        }

        $this->equipmentService->delete($equipment->id);

        return redirect()
            ->route('equipment.index')
            ->with('success', 'Equipment deleted successfully!');
    }
}
