<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_method')->default('card')->after('comment');
            $table->unsignedSmallInteger('installment_term')->nullable()->after('payment_method');
            $table->date('installment_birth_date')->nullable()->after('installment_term');
            $table->string('installment_passport')->nullable()->after('installment_birth_date');
            $table->boolean('installment_consent')->nullable()->after('installment_passport');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'payment_method',
                'installment_term',
                'installment_birth_date',
                'installment_passport',
                'installment_consent',
            ]);
        });
    }
};
