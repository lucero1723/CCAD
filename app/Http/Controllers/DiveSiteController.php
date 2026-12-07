<?php

namespace App\Http\Controllers;

use App\Models\DiveSite;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class DiveSiteController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('dive-sites/index', [
            'diveSites' => DiveSite::latest()->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('dive-sites/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'site_name' => [
                'required',
                'string',
                'max:255',
                'unique:dive_sites,site_name',
            ],
            'minimum_certification_level' => [
                'required',
                'integer',
                Rule::in([1, 2, 3]),
            ],
            'required_max_depth' => [
                'required',
                'numeric',
                'min:1',
                'max:999.99',
            ],
        ]);

        DiveSite::create($validated);

        return redirect()
            ->route('dive-sites.index')
            ->with('success', 'Dive site added successfully!');
    }

    public function show(DiveSite $diveSite): Response
    {
        return Inertia::render('dive-sites/edit', [
            'diveSite' => $diveSite,
        ]);
    }

    public function edit(DiveSite $diveSite): Response
    {
        return Inertia::render('dive-sites/edit', [
            'diveSite' => $diveSite,
        ]);
    }

    public function update(
        Request $request,
        DiveSite $diveSite
    ): RedirectResponse {
        $validated = $request->validate([
            'site_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('dive_sites', 'site_name')->ignore($diveSite->id),
            ],
            'minimum_certification_level' => [
                'required',
                'integer',
                Rule::in([1, 2, 3]),
            ],
            'required_max_depth' => [
                'required',
                'numeric',
                'min:1',
                'max:999.99',
            ],
        ]);

        $diveSite->update($validated);

        return redirect()
            ->route('dive-sites.index')
            ->with('success', 'Dive site updated successfully!');
    }

    public function destroy(DiveSite $diveSite): RedirectResponse
    {
        if ($diveSite->rentals()->exists()) {
            return back()->withErrors([
                'diveSite' => 'This dive site has rental records and cannot be deleted.',
            ]);
        }

        $diveSite->delete();

        return redirect()
            ->route('dive-sites.index')
            ->with('success', 'Dive site deleted successfully!');
    }
}
