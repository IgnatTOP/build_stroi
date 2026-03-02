<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Лендинг
Route::get('/', HomeController::class)->name('home');

Route::get('/catalog', [CatalogController::class, 'index'])->name('catalog');
Route::get('/catalog/{category}', [CatalogController::class, 'category'])->name('catalog.category');
Route::get('/product/{slug}', [CatalogController::class, 'show'])->name('product.show');
Route::get('/compare', function () {
    return Inertia::render('landing/Compare');
})->name('compare');

Route::get('/projects', function () {
    $projects = config('house-projects', []);

    $productIds = collect($projects)
        ->flatMap(fn ($project) => collect($project['items'] ?? [])->pluck('product_id'))
        ->unique()
        ->filter()
        ->values();

    $products = Product::with('category')
        ->whereIn('id', $productIds)
        ->where('is_active', true)
        ->get();

    return Inertia::render('landing/Projects', [
        'projects' => $projects,
        'products' => ProductResource::collection($products)->resolve(),
    ]);
})->name('projects');

// Корзина
Route::get('/cart', [CartController::class, 'index'])->name('cart');
Route::post('/cart/add', [CartController::class, 'add'])->name('cart.add');
Route::patch('/cart/update', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/remove', [CartController::class, 'remove'])->name('cart.remove');
Route::delete('/cart/clear', [CartController::class, 'clear'])->name('cart.clear');

// Заказы
Route::post('/order', [OrderController::class, 'store'])->name('order.store');
Route::get('/order/{order}/success', [OrderController::class, 'success'])->name('order.success');

// Профиль
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile');
});

// Контакты
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::get('/sales', function () {
    $products = Product::with('category')
        ->where('is_active', true)
        ->whereNotNull('old_price')
        ->paginate(12);

    return Inertia::render('landing/Sales', [
        'products' => [
            'data' => \App\Http\Resources\ProductResource::collection($products->items())->resolve(),
            'meta' => [
                'currentPage' => $products->currentPage(),
                'lastPage' => $products->lastPage(),
                'perPage' => $products->perPage(),
                'total' => $products->total(),
            ],
        ],
    ]);
})->name('sales');

Route::get('/delivery', function () {
    return Inertia::render('landing/Delivery');
})->name('delivery');

Route::get('/about', function () {
    return Inertia::render('landing/About');
})->name('about');

Route::get('/contacts', function () {
    return Inertia::render('landing/Contacts');
})->name('contacts');

// Админка
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [App\Http\Controllers\AdminController::class, 'dashboard'])->name('dashboard');
    Route::get('/products', [App\Http\Controllers\AdminController::class, 'products'])->name('products');
    Route::post('/products', [App\Http\Controllers\AdminController::class, 'storeProduct'])->name('products.store');
    Route::put('/products/{product}', [App\Http\Controllers\AdminController::class, 'updateProduct'])->name('products.update');
    Route::delete('/products/{product}', [App\Http\Controllers\AdminController::class, 'deleteProduct'])->name('products.delete');

    Route::get('/orders', [App\Http\Controllers\AdminController::class, 'orders'])->name('orders');
    Route::put('/orders/{order}/status', [App\Http\Controllers\AdminController::class, 'updateOrderStatus'])->name('orders.status');
    Route::delete('/orders/{order}', [App\Http\Controllers\AdminController::class, 'deleteOrder'])->name('orders.delete');

    Route::get('/categories', [App\Http\Controllers\AdminController::class, 'categories'])->name('categories');
    Route::post('/categories', [App\Http\Controllers\AdminController::class, 'storeCategory'])->name('categories.store');
    Route::put('/categories/{category}', [App\Http\Controllers\AdminController::class, 'updateCategory'])->name('categories.update');
    Route::delete('/categories/{category}', [App\Http\Controllers\AdminController::class, 'deleteCategory'])->name('categories.delete');

    Route::get('/contacts', [App\Http\Controllers\AdminController::class, 'contacts'])->name('contacts');
    Route::put('/contacts/{contact}/read', [App\Http\Controllers\AdminController::class, 'markContactRead'])->name('contacts.read');
    Route::delete('/contacts/{contact}', [App\Http\Controllers\AdminController::class, 'deleteContact'])->name('contacts.delete');
});

require __DIR__.'/settings.php';
