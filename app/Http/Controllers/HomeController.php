<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $featuredProducts = Product::with('category')
            ->where('is_active', true)
            ->where('is_featured', true)
            ->where('in_stock', true)
            ->limit(4)
            ->get();

        $saleProducts = Product::with('category')
            ->where('is_active', true)
            ->whereNotNull('old_price')
            ->where('in_stock', true)
            ->limit(4)
            ->get();

        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('landing/Home', [
            'featuredProducts' => ProductResource::collection($featuredProducts),
            'saleProducts' => ProductResource::collection($saleProducts),
            'categories' => $categories,
        ]);
    }
}
