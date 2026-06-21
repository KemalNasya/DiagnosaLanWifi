<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Drop user_id foreign key and column – consultations are now anonymous.
     */
    public function up(): void
    {
        Schema::table('riwayat_konsultasis', function (Blueprint $table) {
            // Drop foreign key constraint first, then the column
            $table->dropForeign(['user_id']);
            $table->dropColumn('user_id');
        });
    }

    /**
     * Reverse the migrations.
     * Re-add user_id as nullable so existing data is not broken on rollback.
     */
    public function down(): void
    {
        Schema::table('riwayat_konsultasis', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade');
        });
    }
};
