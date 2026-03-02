export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    oldPrice: number | null;
    old_price?: number | null; // Laravel snake_case
    unit: string;
    inStock: boolean;
    in_stock?: boolean; // Laravel snake_case
    stockQuantity: number;
    stock_quantity?: number; // Laravel snake_case
    image: string | null;
    images: string[] | null;
    categoryId: number;
    category_id?: number; // Laravel snake_case
    category?: Category;
    attributes: ProductAttribute[] | null;
    isActive?: boolean;
    is_active?: boolean;
    isFeatured?: boolean;
    is_featured?: boolean;
    createdAt?: string;
    created_at?: string;
    updatedAt?: string;
    updated_at?: string;
}

export interface ProductAttribute {
    name: string;
    value: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    icon?: string | null;
    image?: string | null;
    parentId?: number | null;
    parent_id?: number | null;
    children?: Category[];
    productsCount?: number;
    products_count?: number;
    sortOrder?: number;
    sort_order?: number;
    isActive?: boolean;
    is_active?: boolean;
}

export interface CartItem {
    id: number;
    product: Product;
    quantity: number;
}

export interface Cart {
    items: CartItem[];
    total: number;
    itemsCount: number;
}

export interface Order {
    id: number;
    number: string;
    status: OrderStatus;
    items: OrderItem[];
    total: number;
    deliveryAddress: string;
    delivery_address?: string;
    deliveryDate?: string | null;
    delivery_date?: string | null;
    customerName: string;
    customer_name?: string;
    customerPhone: string;
    customer_phone?: string;
    customerEmail?: string | null;
    customer_email?: string | null;
    comment?: string | null;
    createdAt?: string;
    created_at?: string;
}

export interface OrderItem {
    id: number;
    product: Product;
    quantity: number;
    price: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
    role: 'customer' | 'manager' | 'admin';
    avatar?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        currentPage: number;
        current_page?: number;
        lastPage: number;
        last_page?: number;
        perPage: number;
        per_page?: number;
        total: number;
    };
    links?: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
}
