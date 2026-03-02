<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->unique()->randomElement([
            'Кирпич и блоки',
            'Сухие смеси',
            'Пиломатериалы',
            'Кровля',
            'Изоляция',
            'Инструменты',
            'Крепёж',
            'Электрика',
            'Сантехника',
            'Отделочные материалы',
        ]);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'icon' => fake()->randomElement(['Blocks', 'Package', 'TreePine', 'Home', 'Layers', 'Wrench', 'Hammer', 'Zap']),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }
}
