<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Создаём админа если его нет
        if (!User::where('email', 'admin@stroymarket.ru')->exists()) {
            User::create([
                'name' => 'Администратор',
                'email' => '1',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]);
        }
    }
}
