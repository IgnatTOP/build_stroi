<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function prepareForValidation(): void
    {
        // Ничего не делаем, просто принимаем все поля как есть
    }

    public function rules(): array
    {
        return [
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'required|string|max:20',
            'customer_email' => 'nullable|email|max:255',
            'delivery_address' => 'required|string|max:500',
            'delivery_date' => 'nullable|date|after_or_equal:today',
            'comment' => 'nullable|string|max:1000',
            'payment_method' => 'required|string|in:card,cash,installment',
            'installment_term' => 'required_if:payment_method,installment|nullable|integer|in:3,6,12',
            'installment_birth_date' => 'required_if:payment_method,installment|nullable|date|before_or_equal:today',
            'installment_passport' => 'required_if:payment_method,installment|nullable|string|max:20',
            'installment_consent' => 'nullable|boolean',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'customer_name.required' => 'Укажите ваше имя',
            'customer_phone.required' => 'Укажите номер телефона',
            'delivery_address.required' => 'Укажите адрес доставки',
            'delivery_date.after_or_equal' => 'Дата доставки не может быть в прошлом',
            'payment_method.required' => 'Выберите способ оплаты',
            'payment_method.in' => 'Выберите корректный способ оплаты',
            'installment_term.required_if' => 'Укажите срок рассрочки',
            'installment_term.in' => 'Укажите корректный срок рассрочки',
            'installment_birth_date.required_if' => 'Укажите дату рождения для рассрочки',
            'installment_birth_date.before_or_equal' => 'Дата рождения не может быть в будущем',
            'installment_passport.required_if' => 'Укажите паспортные данные для рассрочки',
            'installment_consent.accepted' => 'Необходимо согласие на обработку данных для рассрочки',
        ];
    }
}
