<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'price' => (float) $this->price,
            'oldPrice' => $this->old_price ? (float) $this->old_price : null,
            'unit' => $this->unit,
            'inStock' => $this->in_stock,
            'stockQuantity' => $this->stock_quantity,
            'image' => $this->image ? '/' . ltrim($this->image, '/') : null,
            'images' => $this->images,
            'categoryId' => $this->category_id,
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->category->id,
                'name' => $this->category->name,
                'slug' => $this->category->slug,
                'icon' => $this->category->icon,
            ]),
            'attributes' => $this->attributes,
            'isFeatured' => $this->is_featured,
        ];
    }
}
