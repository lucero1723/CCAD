<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Models\DiveEquipment;

class StoreDiveEquipmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'gear_item_name' => [
                'required',
                'string',
                'max:255',
            ],

            'gear_serial' => [
                'required',
                'string',
                'max:255',
                Rule::unique((new DiveEquipment)->getTable(), 'gear_serial'),
            ],

            'daily_fee' => [
                'required',
                'numeric',
                'min:0',
            ],

            'status' => [
                'required',
                'string',
                Rule::in(['available', 'rented', 'maintenance']),
            ],
        ];
    }
}
