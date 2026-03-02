<?php

use App\Models\Category;
use App\Models\Product;

beforeEach(function () {
    $this->category = Category::create([
        'name' => 'Test Category',
        'slug' => 'test-category',
        'is_active' => true,
    ]);

    $this->product = Product::create([
        'name' => 'Test Product',
        'slug' => 'test-product',
        'price' => 100,
        'unit' => 'шт',
        'in_stock' => true,
        'stock_quantity' => 10,
        'is_active' => true,
        'category_id' => $this->category->id,
    ]);
});

it('can add product to cart', function () {
    $response = $this->post('/cart/add', [
        'product_id' => $this->product->id,
        'quantity' => 2,
    ]);

    $response->assertRedirect();
    expect(session('cart'))->toBe([$this->product->id => 2]);
});

it('cannot add more than stock quantity', function () {
    $response = $this->post('/cart/add', [
        'product_id' => $this->product->id,
        'quantity' => 15,
    ]);

    $response->assertSessionHasErrors('quantity');
});

it('can update cart quantity', function () {
    session(['cart' => [$this->product->id => 2]]);

    $response = $this->patch('/cart/update', [
        'product_id' => $this->product->id,
        'quantity' => 5,
    ]);

    $response->assertRedirect();
    expect(session('cart'))->toBe([$this->product->id => 5]);
});

it('cannot update to more than stock', function () {
    session(['cart' => [$this->product->id => 2]]);

    $response = $this->patch('/cart/update', [
        'product_id' => $this->product->id,
        'quantity' => 20,
    ]);

    $response->assertSessionHasErrors('quantity');
});

it('can remove product from cart', function () {
    session(['cart' => [$this->product->id => 2]]);

    $response = $this->delete('/cart/remove', [
        'product_id' => $this->product->id,
    ]);

    $response->assertRedirect();
    expect(session('cart'))->toBe([]);
});

it('can view cart page', function () {
    session(['cart' => [$this->product->id => 2]]);

    $response = $this->get('/cart');

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('landing/Cart')
        ->has('items', 1)
    );
});
