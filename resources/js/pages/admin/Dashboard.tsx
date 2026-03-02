import { Head } from '@inertiajs/react';
import { DollarSign, Package, ShoppingCart, Clock } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminLayout } from '@/layouts/admin-layout';

interface Order {
    id: number;
    number: string;
    customer_name: string;
    total: number;
    status: string;
    created_at: string;
}

interface DashboardProps {
    stats: {
        revenue: number;
        ordersCount: number;
        productsCount: number;
        newOrdersCount: number;
    };
    recentOrders: Order[];
}

const statusLabels: Record<string, string> = {
    pending: 'Новый',
    confirmed: 'Подтверждён',
    processing: 'В обработке',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    cancelled: 'Отменён',
};

const statusColors: Record<string, string> = {
    pending: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    confirmed: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300',
    processing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

export default function Dashboard({ stats, recentOrders }: DashboardProps) {
    const statCards = [
        { title: 'Выручка', value: formatPrice(stats?.revenue || 0), icon: DollarSign },
        { title: 'Всего заказов', value: stats?.ordersCount || 0, icon: ShoppingCart },
        { title: 'Товаров', value: stats?.productsCount || 0, icon: Package },
        { title: 'Новых заказов', value: stats?.newOrdersCount || 0, icon: Clock },
    ];

    return (
        <AdminLayout>
            <Head title="Админ-панель" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Дашборд</h1>
                    <p className="text-muted-foreground">Обзор показателей магазина</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((stat) => (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Последние заказы</CardTitle>
                        <CardDescription>Недавние заказы в магазине</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentOrders?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b text-left text-sm text-muted-foreground">
                                            <th className="pb-3 font-medium">№ Заказа</th>
                                            <th className="pb-3 font-medium">Клиент</th>
                                            <th className="pb-3 font-medium">Сумма</th>
                                            <th className="pb-3 font-medium">Статус</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.map((order) => (
                                            <tr key={order.id} className="border-b last:border-0">
                                                <td className="py-3 font-medium">#{order.number}</td>
                                                <td className="py-3">{order.customer_name}</td>
                                                <td className="py-3">{formatPrice(order.total)}</td>
                                                <td className="py-3">
                                                    <Badge className={statusColors[order.status]}>
                                                        {statusLabels[order.status] || order.status}
                                                    </Badge>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-center text-muted-foreground py-8">Заказов пока нет</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
