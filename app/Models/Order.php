<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'number',
        'status',
        'total',
        'customer_name',
        'customer_phone',
        'customer_email',
        'telegram_chat_id',
        'delivery_address',
        'delivery_date',
        'comment',
        'payment_method',
        'installment_term',
        'installment_birth_date',
        'installment_passport',
        'installment_consent',
        'user_id',
    ];

    protected function casts(): array
    {
        return [
            'total' => 'decimal:2',
            'delivery_date' => 'date',
            'installment_term' => 'integer',
            'installment_birth_date' => 'date',
            'installment_consent' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public static function generateNumber(): string
    {
        $lastOrder = static::query()->latest('id')->first();
        $nextId = $lastOrder ? $lastOrder->id + 1 : 1;

        return str_pad((string) $nextId, 6, '0', STR_PAD_LEFT);
    }
}
