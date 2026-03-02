<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(Request $request): Response
    {
        $cart = $request->session()->get('cart', []);
        $productIds = array_keys($cart);

        $products = Product::with('category')
            ->whereIn('id', $productIds)
            ->where('is_active', true)
            ->get();

        $items = $products->map(function ($product) use ($cart) {
            $quantity = $cart[$product->id] ?? 0;
            if ($quantity <= 0) {
                return null;
            }

            return [
                'product' => (new ProductResource($product))->resolve(),
                'quantity' => $quantity,
            ];
        })->filter()->values()->all();

        return Inertia::render('landing/Cart', [
            'items' => $items,
        ]);
    }

    public function add(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $product = Product::findOrFail($data['product_id']);

        if (! $product->is_active || ! $product->in_stock) {
            return back()->withErrors(['product' => 'Товар недоступен']);
        }

        $cart = $request->session()->get('cart', []);
        $currentQty = $cart[$product->id] ?? 0;
        $newQty = $currentQty + $data['quantity'];

        if ($newQty > $product->stock_quantity) {
            return back()->withErrors(['quantity' => "Доступно только {$product->stock_quantity} {$product->unit}"]);
        }

        $cart[$product->id] = $newQty;
        $request->session()->put('cart', $cart);

        return back()->with('success', 'Товар добавлен в корзину');
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
            'quantity' => 'required|integer|min:0',
        ]);

        $product = Product::findOrFail($data['product_id']);
        $cart = $request->session()->get('cart', []);

        if ($data['quantity'] === 0) {
            unset($cart[$product->id]);
        } else {
            if ($data['quantity'] > $product->stock_quantity) {
                return back()->withErrors(['quantity' => "Доступно только {$product->stock_quantity} {$product->unit}"]);
            }
            $cart[$product->id] = $data['quantity'];
        }

        $request->session()->put('cart', $cart);

        return back();
    }

    public function remove(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
        ]);

        $cart = $request->session()->get('cart', []);
        unset($cart[$data['product_id']]);
        $request->session()->put('cart', $cart);

        return back();
    }

    public function clear(Request $request): RedirectResponse
    {
        $request->session()->forget('cart');

        return back();
    }
}
