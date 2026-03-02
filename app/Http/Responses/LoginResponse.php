<?php

namespace App\Http\Responses;

use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;

class LoginResponse implements LoginResponseContract
{
    public function toResponse($request)
    {
        $user = $request->user();

        // Если админ - редирект в админку
        if ($user && $user->email === 'admin@stroymarket.ru') {
            return redirect()->intended('/admin');
        }

        return redirect()->intended('/');
    }
}
