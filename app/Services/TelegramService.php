<?php

namespace App\Services;

use App\Models\Order;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class TelegramService
{
    private string $botToken;
    private string $apiUrl;

    public function __construct()
    {
        $this->botToken = config('services.telegram.bot_token');
        $this->apiUrl = "https://api.telegram.org/bot{$this->botToken}";
    }

    public function sendOrderNotification(Order $order, string $chatId): bool
    {
        if (empty($this->botToken)) {
            Log::warning('Telegram bot token not configured');
            return false;
        }

        $message = $this->formatOrderMessage($order);

        try {
            $response = Http::post("{$this->apiUrl}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => 'HTML',
            ]);

            return $response->successful();
        } catch (\Exception $e) {
            Log::error('Failed to send Telegram notification', [
                'error' => $e->getMessage(),
                'order_id' => $order->id,
            ]);
            return false;
        }
    }

    public function sendStatusUpdate(Order $order, string $chatId, string $oldStatus, string $newStatus): bool
    {
        if (empty($this->botToken)) {
            return false;
        }

        $statusLabels = [
            'pending' => 'Новый',
            'confirmed' => 'Подтверждён',
            'processing' => 'В обработке',
            'shipped' => 'Отправлен',
            'delivered' => 'Доставлен',
            'cancelled' => 'Отменён',
        ];

        $message = "🔔 <b>Статус заказа #{$order->number} изменён</b>\n\n";
        $message .= "Было: {$statusLabels[$oldStatus]}\n";
        $message .= "Стало: <b>{$statusLabels[$newStatus]}</b>\n\n";
        $message .= "Сумма: " . number_format($order->total, 0, ',', ' ') . " ₽";

        try {
            $response = Http::post("{$this->apiUrl}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => 'HTML',
            ]);

            return $response->successful();
        } catch (\Exception $e) {
            Log::error('Failed to send Telegram status update', [
                'error' => $e->getMessage(),
                'order_id' => $order->id,
            ]);
            return false;
        }
    }

    private function formatOrderMessage(Order $order): string
    {
        $paymentLabels = [
            'card' => 'Карта',
            'cash' => 'Наличные',
            'installment' => 'Рассрочка',
        ];

        $message = "✅ <b>Заказ #{$order->number} оформлен</b>\n\n";
        $message .= "💰 Сумма: <b>" . number_format($order->total, 0, ',', ' ') . " ₽</b>\n";
        $message .= "💳 Оплата: {$paymentLabels[$order->payment_method]}\n\n";
        $message .= "👤 {$order->customer_name}\n";
        $message .= "📞 {$order->customer_phone}\n";
        $message .= "📍 {$order->delivery_address}\n\n";
        $message .= "Мы свяжемся с вами для подтверждения заказа.";

        return $message;
    }
}
