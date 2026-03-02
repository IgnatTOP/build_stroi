import { Head, Link } from '@inertiajs/react';
import { CheckCircle, Package, Phone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LandingLayout } from '@/layouts/landing-layout';

interface Order {
    number: string;
    total: number;
    customer_phone: string;
    payment_method: string;
}

interface OrderSuccessProps {
    order: Order;
}

const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

const paymentLabels: Record<string, string> = {
    card: 'Карта',
    cash: 'Наличные',
    installment: 'Рассрочка',
};

export default function OrderSuccess({ order }: OrderSuccessProps) {
    return (
        <LandingLayout>
            <Head title="Заказ оформлен" />

            <div className="container mx-auto px-4 py-16">
                <Card className="mx-auto max-w-2xl">
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                            <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
                        </div>
                        <CardTitle className="text-2xl">Заказ успешно оформлен!</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="rounded-lg bg-muted/50 p-4 text-center">
                            <p className="text-sm text-muted-foreground">Номер заказа</p>
                            <p className="text-3xl font-bold text-primary">#{order.number}</p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Сумма заказа</span>
                                <span className="text-lg font-semibold">{formatPrice(order.total)}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Способ оплаты</span>
                                <span className="font-medium">{paymentLabels[order.payment_method]}</span>
                            </div>
                        </div>

                        <div className="space-y-3 rounded-lg border border-border/60 bg-muted/30 p-4">
                            <div className="flex items-start gap-3">
                                <Phone className="mt-0.5 h-5 w-5 text-primary" />
                                <div className="flex-1">
                                    <p className="font-medium">Мы свяжемся с вами</p>
                                    <p className="text-sm text-muted-foreground">
                                        Наш менеджер позвонит на номер {order.customer_phone} для подтверждения заказа
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Package className="mt-0.5 h-5 w-5 text-primary" />
                                <div className="flex-1">
                                    <p className="font-medium">Отслеживание заказа</p>
                                    <p className="text-sm text-muted-foreground">
                                        Вы получите уведомления об изменении статуса заказа
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button asChild variant="outline" className="flex-1">
                                <Link href="/">На главную</Link>
                            </Button>
                            <Button asChild className="flex-1">
                                <Link href="/catalog">Продолжить покупки</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </LandingLayout>
    );
}
