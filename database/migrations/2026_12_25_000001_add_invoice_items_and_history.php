<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->json('billing_items')->nullable();
        });

        Schema::create('invoice_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained()->cascadeOnDelete();
            $table->string('action');
            $table->string('invoice_number')->nullable();
            $table->decimal('amount', 14, 2)->nullable();
            $table->json('snapshot');
            $table->timestamps();

            $table->index(['project_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoice_histories');

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn('billing_items');
        });
    }
};
