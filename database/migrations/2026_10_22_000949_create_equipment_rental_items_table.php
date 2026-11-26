
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('equipment_rental_items', function (Blueprint $table) {
            $table->id();

            // Foreign key: Equipment Rental
            $table->foreignId('equipment_rental_id')
                ->constrained('equipment_rentals')
                ->onDelete('cascade');

            // Foreign key: Dive Equipment
            $table->foreignId('dive_equipment_id')
                ->constrained('dive_equipment')
                ->onDelete('restrict');

            // Rental item details
            $table->decimal('daily_fee', 10, 2);
            $table->string('return_condition')->nullable();

            // Timestamps
            $table->timestamps();

            // Prevent duplicate equipment entries in the same rental
            $table->unique(
                ['equipment_rental_id', 'dive_equipment_id'],
                'rental_item_unique'
            );
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('equipment_rental_items');
    }
};
