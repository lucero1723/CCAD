<?php

namespace App\Http\Controllers;

use App\Models\Diver;
use App\Models\EquipmentRental;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class DiverController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('divers/index', [
            'divers' => Diver::latest()->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('divers/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'diver_name' => ['required', 'string', 'max:255'],
            'certification_level' => [
                'required',
                Rule::in([
                    'Open Water',
                    'Advanced Open Water',
                    'Rescue Diver',
                ]),
            ],
            'cert_number' => [
                'required',
                'string',
                'max:255',
                'unique:divers,cert_number',
            ],
        ]);

        Diver::create($validated);

        return redirect()
            ->route('divers.index')
            ->with('success', 'Diver added successfully!');
    }

    public function show(Diver $diver): Response
    {
        return Inertia::render('divers/edit', [
            'diver' => $diver,
        ]);
    }

    public function edit(Diver $diver): Response
    {
        return Inertia::render('divers/edit', [
            'diver' => $diver,
        ]);
    }

    public function update(Request $request, Diver $diver): RedirectResponse
    {
        $validated = $request->validate([
            'diver_name' => ['required', 'string', 'max:255'],
            'certification_level' => [
                'required',
                Rule::in([
                    'Open Water',
                    'Advanced Open Water',
                    'Rescue Diver',
                ]),
            ],
            'cert_number' => [
                'required',
                'string',
                'max:255',
                Rule::unique('divers', 'cert_number')->ignore($diver->id),
            ],
        ]);

        $diver->update($validated);

        return redirect()
            ->route('divers.index')
            ->with('success', 'Diver updated successfully!');
    }

    public function destroy(Diver $diver): RedirectResponse
    {
        $hasRentals = EquipmentRental::where(
            'diver_id',
            $diver->id
        )->exists();

        if ($hasRentals) {
            return back()->withErrors([
                'diver' => 'This diver has rental records and cannot be deleted.',
            ]);
        }

        $diver->delete();

        return redirect()
            ->route('divers.index')
            ->with('success', 'Diver deleted successfully!');
    }
}
