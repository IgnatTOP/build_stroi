import { Head, Link, router, usePage } from '@inertiajs/react';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { LandingLayout } from '@/layouts/landing-layout';
import type { Product } from '@/shared/types';

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartProps {
    items: CartItem[];
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(price);
};

export default function Cart({ items = [] }: CartProps) {
    const { flash, errors } = usePage().props as { flash?: { success?: string }; errors?: Record<string, string> };
    const [showCheckout, setShowCheckout] = useState(false);
    const [form, setForm] = useState({
        customer_name: '',
        customer_phone: '',
        customer_email: '',
        telegram_chat_id: '',
        delivery_address: '',
        delivery_date: '',
        comment: '',
        payment_method: 'card',
        installment_term: '',
        installment_birth_date: '',
        installment_passport: '',
        installment_consent: false,
    });
    const [processing, setProcessing] = useState(false);

    console.log('Cart loaded, payment_method:', form.payment_method);

    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const delivery = subtotal > 50000 ? 0 : 3500;
    const total = subtotal + delivery;
    const installmentTerm = Number(form.installment_term || 0);
    const installmentMonthly = installmentTerm > 0 ? Math.ceil(total / installmentTerm) : 0;

    const updateQuantity = (productId: number, quantity: number) => {
        router.patch('/cart/update', { product_id: productId, quantity }, { preserveScroll: true });
    };

    const removeItem = (productId: number) => {
        router.delete('/cart/remove', { data: { product_id: productId }, preserveScroll: true });
    };

    const submitOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        
        const data = { ...form };
        if (form.payment_method !== 'installment') {
            delete data.installment_term;
            delete data.installment_birth_date;
            delete data.installment_passport;
            delete data.installment_consent;
        }
        
        router.post('/order', data, {
            onFinish: () => setProcessing(false),
            onSuccess: () => setShowCheckout(false),
        });
    };

    return (
        <LandingLayout>
            <Head title="Корзина" />

            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold">Корзина</h1>

                {flash?.success && (
                    <div className="mb-6 rounded-lg bg-green-100 p-4 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        {flash.success}
                    </div>
                )}

                {Object.keys(errors || {}).length > 0 && (
                    <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                        {Object.values(errors || {}).map((error, i) => (
                            <div key={i}>{error}</div>
                        ))}
                    </div>
                )}

                {items.length > 0 ? (
                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Товары */}
                        <div className="lg:col-span-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Товары в корзине ({items.length})</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {items.map((item, index) => (
                                        <div key={item.product.id}>
                                            <div className="flex gap-4">
                                                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                                                    {item.product.image ? (
                                                        <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-2xl">📦</div>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <Link href={`/product/${item.product.slug}`} className="font-medium hover:text-primary">
                                                        {item.product.name}
                                                    </Link>
                                                    <p className="text-sm text-muted-foreground">
                                                        {formatPrice(item.product.price)} / {item.product.unit}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        В наличии: {item.product.stockQuantity} {item.product.unit}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </Button>
                                                    <Input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) => updateQuantity(item.product.id, Math.max(1, Number(e.target.value)))}
                                                        className="h-8 w-20 text-center"
                                                        min={1}
                                                        max={item.product.stockQuantity}
                                                    />
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.product.id, Math.min(item.product.stockQuantity, item.quantity + 1))}
                                                        disabled={item.quantity >= item.product.stockQuantity}
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-semibold">{formatPrice(item.product.price * item.quantity)}</div>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() => removeItem(item.product.id)}
                                                    >
                                                        <Trash2 className="mr-1 h-4 w-4" />
                                                        Удалить
                                                    </Button>
                                                </div>
                                            </div>
                                            {index < items.length - 1 && <Separator className="mt-4" />}
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Итого / Оформление */}
                        <div>
                            <Card className="sticky top-24">
                                <CardHeader>
                                    <CardTitle>{showCheckout ? 'Оформление заказа' : 'Итого'}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {!showCheckout ? (
                                        <div className="space-y-3">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Товары ({items.length})</span>
                                                <span>{formatPrice(subtotal)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Доставка</span>
                                                <span>{delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</span>
                                            </div>
                                            {delivery > 0 && (
                                                <p className="text-xs text-muted-foreground">Бесплатная доставка от {formatPrice(50000)}</p>
                                            )}
                                            <Separator />
                                            <div className="flex justify-between text-lg font-bold">
                                                <span>К оплате</span>
                                                <span className="text-primary">{formatPrice(total)}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={submitOrder} className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="payment_method">Способ оплаты *</Label>
                                                <Select
                                                    value={form.payment_method}
                                                    onValueChange={(value) =>
                                                        setForm((prev) => ({
                                                            ...prev,
                                                            payment_method: value,
                                                            installment_term: value === 'installment' ? prev.installment_term : '',
                                                            installment_birth_date: value === 'installment' ? prev.installment_birth_date : '',
                                                            installment_passport: value === 'installment' ? prev.installment_passport : '',
                                                            installment_consent: value === 'installment' ? prev.installment_consent : false,
                                                        }))
                                                    }
                                                >
                                                    <SelectTrigger id="payment_method">
                                                        <SelectValue placeholder="Выберите способ оплаты" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="card">Карта</SelectItem>
                                                        <SelectItem value="cash">Наличные при получении</SelectItem>
                                                        <SelectItem value="installment">Рассрочка</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            {form.payment_method === 'installment' && (
                                                <div className="space-y-4 rounded-lg border border-border/60 bg-muted/30 p-4">
                                                    <div>
                                                        <p className="text-sm font-semibold">Шаг 1. Срок рассрочки</p>
                                                        <p className="text-xs text-muted-foreground">Выберите удобный срок и сразу увидите ежемесячный платёж.</p>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label htmlFor="installment_term">Срок *</Label>
                                                        <Select
                                                            value={form.installment_term}
                                                            onValueChange={(value) => setForm({ ...form, installment_term: value })}
                                                        >
                                                            <SelectTrigger id="installment_term">
                                                                <SelectValue placeholder="Выберите срок" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="3">3 месяца</SelectItem>
                                                                <SelectItem value="6">6 месяцев</SelectItem>
                                                                <SelectItem value="12">12 месяцев</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>
                                                    <div className="rounded-md bg-background/80 p-3 text-sm">
                                                        <p className="font-medium">Шаг 2. Сводка</p>
                                                        <div className="mt-2 space-y-1 text-muted-foreground">
                                                            <div className="flex justify-between">
                                                                <span>Сумма заказа</span>
                                                                <span className="text-foreground">{formatPrice(total)}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span>Срок</span>
                                                                <span className="text-foreground">
                                                                    {installmentTerm ? `${installmentTerm} мес.` : '—'}
                                                                </span>
                                                            </div>
                                                            <div className="flex justify-between font-medium text-foreground">
                                                                <span>Платёж в месяц</span>
                                                                <span>{installmentTerm ? formatPrice(installmentMonthly) : '—'}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <p className="text-sm font-semibold">Шаг 3. Обязательные данные</p>
                                                        <div className="space-y-3">
                                                            <div className="space-y-2">
                                                                <Label htmlFor="installment_birth_date">Дата рождения *</Label>
                                                                <Input
                                                                    id="installment_birth_date"
                                                                    type="date"
                                                                    value={form.installment_birth_date}
                                                                    onChange={(e) => setForm({ ...form, installment_birth_date: e.target.value })}
                                                                    required={form.payment_method === 'installment'}
                                                                    max={new Date().toISOString().split('T')[0]}
                                                                />
                                                            </div>
                                                            <div className="space-y-2">
                                                                <Label htmlFor="installment_passport">Паспорт (серия и номер) *</Label>
                                                                <Input
                                                                    id="installment_passport"
                                                                    value={form.installment_passport}
                                                                    onChange={(e) => setForm({ ...form, installment_passport: e.target.value })}
                                                                    placeholder="0000 000000"
                                                                    required={form.payment_method === 'installment'}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-2">
                                                        <Checkbox
                                                            id="installment_consent"
                                                            checked={form.installment_consent}
                                                            onCheckedChange={(checked) =>
                                                                setForm({ ...form, installment_consent: Boolean(checked) })
                                                            }
                                                        />
                                                        <Label htmlFor="installment_consent" className="text-xs font-normal leading-relaxed">
                                                            Подтверждаю согласие на обработку персональных данных и условия рассрочки.
                                                        </Label>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="space-y-2">
                                                <Label htmlFor="customer_name">Имя *</Label>
                                                <Input
                                                    id="customer_name"
                                                    value={form.customer_name}
                                                    onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="customer_phone">Телефон *</Label>
                                                <Input
                                                    id="customer_phone"
                                                    type="tel"
                                                    value={form.customer_phone}
                                                    onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="customer_email">Email</Label>
                                                <Input
                                                    id="customer_email"
                                                    type="email"
                                                    value={form.customer_email}
                                                    onChange={(e) => setForm({ ...form, customer_email: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="telegram_chat_id">Telegram ID (для уведомлений)</Label>
                                                <Input
                                                    id="telegram_chat_id"
                                                    value={form.telegram_chat_id}
                                                    onChange={(e) => setForm({ ...form, telegram_chat_id: e.target.value })}
                                                    placeholder="Ваш Telegram ID"
                                                />
                                                <p className="text-xs text-muted-foreground">
                                                    Напишите @userinfobot в Telegram, чтобы узнать свой ID
                                                </p>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="delivery_address">Адрес доставки *</Label>
                                                <Textarea
                                                    id="delivery_address"
                                                    value={form.delivery_address}
                                                    onChange={(e) => setForm({ ...form, delivery_address: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="delivery_date">Желаемая дата доставки</Label>
                                                <Input
                                                    id="delivery_date"
                                                    type="date"
                                                    value={form.delivery_date}
                                                    onChange={(e) => setForm({ ...form, delivery_date: e.target.value })}
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="comment">Комментарий</Label>
                                                <Textarea
                                                    id="comment"
                                                    value={form.comment}
                                                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                                                />
                                            </div>
                                            <Separator />
                                            <div className="flex justify-between text-lg font-bold">
                                                <span>К оплате</span>
                                                <span className="text-primary">{formatPrice(total)}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button type="button" variant="outline" onClick={() => setShowCheckout(false)} className="flex-1">
                                                    Назад
                                                </Button>
                                                <Button type="submit" disabled={processing} className="flex-1">
                                                    {processing ? 'Оформление...' : 'Оформить'}
                                                </Button>
                                            </div>
                                        </form>
                                    )}
                                </CardContent>
                                {!showCheckout && (
                                    <CardFooter>
                                        <Button className="w-full" size="lg" onClick={() => setShowCheckout(true)}>
                                            Оформить заказ
                                        </Button>
                                    </CardFooter>
                                )}
                            </Card>
                        </div>
                    </div>
                ) : (
                    <Card className="py-16 text-center">
                        <CardContent>
                            <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                            <h2 className="mb-2 text-xl font-semibold">Корзина пуста</h2>
                            <p className="mb-6 text-muted-foreground">Добавьте товары из каталога, чтобы оформить заказ</p>
                            <Button asChild>
                                <Link href="/catalog">Перейти в каталог</Link>
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </LandingLayout>
    );
}
