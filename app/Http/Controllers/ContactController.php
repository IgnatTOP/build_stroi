<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'message' => 'required|string|max:2000',
        ], [
            'name.required' => 'Укажите ваше имя',
            'phone.required' => 'Укажите номер телефона',
            'message.required' => 'Напишите сообщение',
        ]);

        Contact::create($data);

        return back()->with('success', 'Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
    }
}
