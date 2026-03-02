import { Head, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { AdminLayout } from '@/layouts/admin-layout';

interface Order {
    id: number;
    number: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string | null;
    delivery_address: string;
    total: number;
    status: string;
    payment_method: string;
    installment_term: number | null;
    installment_birth_date: string | null;
    installment_passport: string | null;
    created_at: string;
}

interface OrdersProps {
    orders: {
        data: Order[];
        meta: { currentPage: number; lastPage: number; total: number };
    };
    filters: { status?: string };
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
    pending: 'bg-blue-100 text-blue-800',
    confirmed: 'bg-cyan-100 text-cyan-800',
    processing: 'bg-yellow-100 text-yellow-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

const paymentLabels: Record<string, string> = {
    card: 'Карта',
    cash: 'Наличные',
    installment: 'Рассрочка',
};

const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function Orders({ orders, filters }: OrdersProps) {
    const handleStatusFilter = (status: string) => {
        router.get('/admin/orders', { status: status === 'all' ? undefined : status }, { preserveState: true });
    };

    const handleStatusChange = (orderId: number, status: string) => {
        router.put(`/admin/orders/${orderId}/status`, { status });
    };

    const handleDelete = (orderId: number) => {
        if (confirm('Удалить заказ?')) {
            router.delete(`/admin/orders/${orderId}`);
        }
    };

    const handlePageChange = (page: number) => {
        router.get('/admin/orders', { ...filters, page }, { preserveState: true });
    };

    return (
        <AdminLayout>
            <Head title="Заказы" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Заказы</h1>
                        <p className="text-muted-foreground">Всего: {orders?.meta?.total || 0}</p>
                    </div>
                    <Select value={filters?.status || 'all'} onValueChange={handleStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Все статусы" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Все статусы</SelectItem>
                            {Object.entries(statusLabels).map(([value, label]) => (
                                <SelectItem key={value} value={value}>{label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Список заказов</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {orders?.data?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b text-left text-sm text-muted-foreground">
                                            <th className="pb-3 font-medium">№</th>
                                            <th className="pb-3 font-medium">Дата</th>
                                            <th className="pb-3 font-medium">Клиент</th>
                                            <th className="pb-3 font-medium">Телефон</th>
                                            <th className="pb-3 font-medium">Оплата</th>
                                            <th className="pb-3 font-medium">Сумма</th>
                                            <th className="pb-3 font-medium">Статус</th>
                                            <th className="pb-3 font-medium"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.data.map((order) => (
                                            <tr key={order.id} className="border-b last:border-0">
                                                <td className="py-3 font-medium">#{order.number}</td>
                                                <td className="py-3 text-sm text-muted-foreground">{formatDate(order.created_at)}</td>
                                                <td className="py-3">{order.customer_name}</td>
                                                <td className="py-3 text-muted-foreground">{order.customer_phone}</td>
                                                <td className="py-3">
                                                    <div className="text-sm">
                                                        {paymentLabels[order.payment_method]}
                                                        {order.payment_method === 'installment' && order.installment_term && (
                                                            <div className="text-xs text-muted-foreground">{order.installment_term} мес.</div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="py-3 font-medium">{formatPrice(order.total)}</td>
                                                <td className="py-3">
                                                    <Select
                                                        value={order.status}
                                                        onValueChange={(status) => handleStatusChange(order.id, status)}
                                                    >
                                                        <SelectTrigger className="h-8 w-[140px]">
                                                            <Badge className={statusColors[order.status]}>
                                                                {statusLabels[order.status]}
                                                            </Badge>
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {Object.entries(statusLabels).map(([value, label]) => (
                                                                <SelectItem key={value} value={value}>{label}</SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </td>
                                                <td className="py-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() => handleDelete(order.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-center text-muted-foreground py-8">Заказов пока нет</p>
                        )}

                        {orders?.meta?.lastPage > 1 && (
                            <div className="mt-4 flex justify-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={orders.meta.currentPage === 1}
                                    onClick={() => handlePageChange(orders.meta.currentPage - 1)}
                                >
                                    ←
                                </Button>
                                <span className="flex items-center px-3 text-sm">
                                    {orders.meta.currentPage} / {orders.meta.lastPage}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={orders.meta.currentPage === orders.meta.lastPage}
                                    onClick={() => handlePageChange(orders.meta.currentPage + 1)}
                                >
                                    →
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
