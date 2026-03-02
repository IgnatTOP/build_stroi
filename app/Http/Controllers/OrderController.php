<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function store(StoreOrderRequest $request): RedirectResponse
    {
        $cart = $request->session()->get('cart', []);

        if (empty($cart)) {
            return back()->withErrors(['cart' => 'Корзина пуста']);
        }

        // Проверка для рассрочки
        if ($request->payment_method === 'installment') {
            if (!$request->installment_term || !$request->installment_birth_date || !$request->installment_passport) {
                return back()->withErrors(['installment' => 'Заполните все поля для рассрочки']);
            }
            if (!$request->boolean('installment_consent')) {
                return back()->withErrors(['installment_consent' => 'Необходимо согласие на обработку данных для рассрочки']);
            }
        }

        $products = Product::whereIn('id', array_keys($cart))
            ->where('is_active', true)
            ->where('in_stock', true)
            ->get()
            ->keyBy('id');

        // Проверяем наличие всех товаров
        $errors = [];
        foreach ($cart as $productId => $quantity) {
            $product = $products->get($productId);

            if (! $product) {
                $errors["product_{$productId}"] = 'Товар недоступен';
                continue;
            }

            if ($quantity > $product->stock_quantity) {
                $errors["product_{$productId}"] = "{$product->name}: доступно только {$product->stock_quantity} {$product->unit}";
            }
        }

        if (! empty($errors)) {
            return back()->withErrors($errors);
        }

        // Создаём заказ
        $order = DB::transaction(function () use ($request, $cart, $products) {
            $total = 0;
            $items = [];

            foreach ($cart as $productId => $quantity) {
                $product = $products->get($productId);
                $itemTotal = $product->price * $quantity;
                $total += $itemTotal;

                $items[] = [
                    'product_id' => $productId,
                    'quantity' => $quantity,
                    'price' => $product->price,
                ];

                // Уменьшаем остаток
                $product->decrement('stock_quantity', $quantity);
                if ($product->stock_quantity <= 0) {
                    $product->update(['in_stock' => false]);
                }
            }

            $order = Order::create([
                'number' => Order::generateNumber(),
                'status' => 'pending',
                'total' => $total,
                'customer_name' => $request->customer_name,
                'customer_phone' => $request->customer_phone,
                'customer_email' => $request->customer_email,
                'telegram_chat_id' => $request->telegram_chat_id,
                'delivery_address' => $request->delivery_address,
                'delivery_date' => $request->delivery_date,
                'comment' => $request->comment,
                'payment_method' => $request->payment_method,
                'installment_term' => $request->payment_method === 'installment' ? $request->installment_term : null,
                'installment_birth_date' => $request->payment_method === 'installment' ? $request->installment_birth_date : null,
                'installment_passport' => $request->payment_method === 'installment' ? $request->installment_passport : null,
                'installment_consent' => $request->payment_method === 'installment' ? $request->boolean('installment_consent') : null,
                'user_id' => $request->user()?->id,
            ]);

            $order->items()->createMany($items);

            return $order;
        });

        $request->session()->forget('cart');

        // Отправляем уведомление в Telegram если указан chat_id
        if ($order->telegram_chat_id) {
            app(\App\Services\TelegramService::class)->sendOrderNotification($order, $order->telegram_chat_id);
        }

        return redirect()->route('order.success', $order)->with('success', "Заказ #{$order->number} успешно оформлен!");
    }

    public function success(Order $order)
    {
        return inertia('landing/OrderSuccess', [
            'order' => [
                'number' => $order->number,
                'total' => $order->total,
                'customer_phone' => $order->customer_phone,
                'payment_method' => $order->payment_method,
            ],
        ]);
    }
}
