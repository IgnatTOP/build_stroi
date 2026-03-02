<?php

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;

beforeEach(function () {
    $this->category = Category::create([
        'name' => 'Test Category',
        'slug' => 'test-cat',
        'is_active' => true,
    ]);

    $this->product = Product::create([
        'name' => 'Test Product',
        'slug' => 'test-prod',
        'price' => 100,
        'unit' => 'шт',
        'in_stock' => true,
        'stock_quantity' => 10,
        'is_active' => true,
        'category_id' => $this->category->id,
    ]);
});

it('can create order from cart', function () {
    session(['cart' => [$this->product->id => 3]]);

    $response = $this->post('/order', [
        'customer_name' => 'Test User',
        'customer_phone' => '+79001234567',
        'customer_email' => 'test@example.com',
        'delivery_address' => 'Test Address',
    ]);

    $response->assertRedirect('/cart');
    expect(Order::count())->toBe(1);

    $order = Order::first();
    expect($order->total)->toBe('300.00');
    expect($order->items)->toHaveCount(1);
    expect($order->items->first()->quantity)->toBe(3);

    // Stock should be reduced
    $this->product->refresh();
    expect($this->product->stock_quantity)->toBe(7);
});

it('cannot order more than stock', function () {
    session(['cart' => [$this->product->id => 15]]);

    $response = $this->post('/order', [
        'customer_name' => 'Test User',
        'customer_phone' => '+79001234567',
        'delivery_address' => 'Test Address',
    ]);

    $response->assertSessionHasErrors();
    expect(Order::count())->toBe(0);
});

it('cannot order with empty cart', function () {
    $response = $this->post('/order', [
        'customer_name' => 'Test User',
        'customer_phone' => '+79001234567',
        'delivery_address' => 'Test Address',
    ]);

    $response->assertSessionHasErrors('cart');
});

it('sets product out of stock when quantity reaches zero', function () {
    session(['cart' => [$this->product->id => 10]]);

    $this->post('/order', [
        'customer_name' => 'Test User',
        'customer_phone' => '+79001234567',
        'delivery_address' => 'Test Address',
    ]);

    $this->product->refresh();
    expect($this->product->stock_quantity)->toBe(0);
    expect($this->product->in_stock)->toBeFalse();
});
