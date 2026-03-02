<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Contact;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function dashboard(): Response
    {
        $stats = [
            'revenue' => Order::where('status', 'delivered')->sum('total'),
            'ordersCount' => Order::count(),
            'productsCount' => Product::count(),
            'newOrdersCount' => Order::where('status', 'pending')->count(),
        ];

        $recentOrders = Order::latest()->take(5)->get();

        return Inertia::render('admin/Dashboard', [
            'stats' => $stats,
            'recentOrders' => $recentOrders,
        ]);
    }

    public function products(Request $request): Response
    {
        $query = Product::with('category');

        if ($search = $request->get('search')) {
            $query->where('name', 'like', "%{$search}%");
        }

        $products = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/Products', [
            'products' => [
                'data' => $products->items(),
                'meta' => [
                    'currentPage' => $products->currentPage(),
                    'lastPage' => $products->lastPage(),
                    'total' => $products->total(),
                ],
            ],
            'filters' => $request->only(['search']),
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function orders(Request $request): Response
    {
        $query = Order::query();

        if ($status = $request->get('status')) {
            $query->where('status', $status);
        }

        $orders = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/Orders', [
            'orders' => [
                'data' => $orders->items(),
                'meta' => [
                    'currentPage' => $orders->currentPage(),
                    'lastPage' => $orders->lastPage(),
                    'total' => $orders->total(),
                ],
            ],
            'filters' => $request->only(['status']),
        ]);
    }

    public function categories(): Response
    {
        $categories = Category::withCount('products')->orderBy('sort_order')->get();

        return Inertia::render('admin/Categories', [
            'categories' => $categories,
        ]);
    }

    public function updateOrderStatus(Order $order, Request $request)
    {
        $request->validate(['status' => 'required|in:pending,confirmed,processing,shipped,delivered,cancelled']);
        
        $oldStatus = $order->status;
        $order->update(['status' => $request->status]);

        // Отправляем уведомление в Telegram если указан chat_id
        if ($order->telegram_chat_id && $oldStatus !== $request->status) {
            app(\App\Services\TelegramService::class)->sendStatusUpdate($order, $order->telegram_chat_id, $oldStatus, $request->status);
        }

        return back();
    }

    public function deleteOrder(Order $order)
    {
        $order->delete();

        return back();
    }

    public function storeProduct(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:products',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'old_price' => 'nullable|numeric|min:0',
            'unit' => 'required|string|max:50',
            'category_id' => 'required|exists:categories,id',
            'in_stock' => 'boolean',
            'stock_quantity' => 'integer|min:0',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ]);

        Product::create($data);

        return back();
    }

    public function updateProduct(Product $product, Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'old_price' => 'nullable|numeric|min:0',
            'unit' => 'required|string|max:50',
            'category_id' => 'required|exists:categories,id',
            'in_stock' => 'boolean',
            'stock_quantity' => 'integer|min:0',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ]);

        $product->update($data);

        return back();
    }

    public function deleteProduct(Product $product)
    {
        $product->delete();

        return back();
    }

    public function storeCategory(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:categories',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        Category::create($data);

        return back();
    }

    public function updateCategory(Category $category, Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        $category->update($data);

        return back();
    }

    public function deleteCategory(Category $category)
    {
        $category->delete();

        return back();
    }

    public function contacts(): Response
    {
        $contacts = Contact::latest()->paginate(20);

        return Inertia::render('admin/Contacts', [
            'contacts' => [
                'data' => $contacts->items(),
                'meta' => [
                    'currentPage' => $contacts->currentPage(),
                    'lastPage' => $contacts->lastPage(),
                    'total' => $contacts->total(),
                ],
            ],
        ]);
    }

    public function markContactRead(Contact $contact)
    {
        $contact->update(['is_read' => true]);

        return back();
    }

    public function deleteContact(Contact $contact)
    {
        $contact->delete();

        return back();
    }
}
