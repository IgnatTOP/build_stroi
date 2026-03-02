import { useCallback, useEffect, useMemo, useState } from 'react';

import type { Product } from '@/shared/types';

const COMPARE_STORAGE_KEY = 'compare:products';
const COMPARE_EVENT = 'compare-updated';

const normalizeProduct = (product: Product): Product => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description ?? null,
    price: product.price,
    oldPrice: product.oldPrice ?? null,
    unit: product.unit,
    inStock: product.inStock,
    stockQuantity: product.stockQuantity,
    image: product.image ?? null,
    images: product.images ?? null,
    categoryId: product.categoryId,
    category: product.category,
    attributes: product.attributes ?? null,
    isActive: product.isActive,
    isFeatured: product.isFeatured,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
});

const readStorage = (): Product[] => {
    if (typeof window === 'undefined') return [];

    try {
        const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw) as Product[];
        if (!Array.isArray(parsed)) return [];

        const seen = new Set<number>();
        return parsed.filter((item) => {
            if (!item || typeof item.id !== 'number') return false;
            if (seen.has(item.id)) return false;
            seen.add(item.id);
            return true;
        });
    } catch {
        return [];
    }
};

const writeStorage = (items: Product[]) => {
    if (typeof window === 'undefined') return;

    try {
        window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(items));
        window.dispatchEvent(new Event(COMPARE_EVENT));
    } catch {
        // ignore write errors
    }
};

export function useCompare() {
    const [items, setItems] = useState<Product[]>([]);

    useEffect(() => {
        setItems(readStorage());

        const sync = () => setItems(readStorage());
        window.addEventListener('storage', sync);
        window.addEventListener(COMPARE_EVENT, sync);
        return () => {
            window.removeEventListener('storage', sync);
            window.removeEventListener(COMPARE_EVENT, sync);
        };
    }, []);

    const isCompared = useCallback(
        (productId: number) => items.some((item) => item.id === productId),
        [items],
    );

    const add = useCallback((product: Product) => {
        setItems((prev) => {
            if (prev.some((item) => item.id === product.id)) return prev;
            const next = [...prev, normalizeProduct(product)];
            writeStorage(next);
            return next;
        });
    }, []);

    const remove = useCallback((productId: number) => {
        setItems((prev) => {
            const next = prev.filter((item) => item.id !== productId);
            writeStorage(next);
            return next;
        });
    }, []);

    const toggle = useCallback((product: Product) => {
        setItems((prev) => {
            const exists = prev.some((item) => item.id === product.id);
            const next = exists
                ? prev.filter((item) => item.id !== product.id)
                : [...prev, normalizeProduct(product)];
            writeStorage(next);
            return next;
        });
    }, []);

    const clear = useCallback(() => {
        setItems(() => {
            writeStorage([]);
            return [];
        });
    }, []);

    const count = items.length;
    const ids = useMemo(() => items.map((item) => item.id), [items]);

    return {
        items,
        ids,
        count,
        isCompared,
        add,
        remove,
        toggle,
        clear,
    };
}
