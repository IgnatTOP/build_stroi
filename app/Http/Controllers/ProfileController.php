<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function index(Request $request): Response
    {
        $orders = $request->user()
            ->orders()
            ->latest()
            ->get()
            ->map(fn ($order) => [
                'id' => $order->id,
                'number' => $order->number,
                'status' => $order->status,
                'total' => $order->total,
                'created_at' => $order->created_at->toISOString(),
            ]);

        return Inertia::render('landing/Profile', [
            'orders' => $orders,
        ]);
    }
}
