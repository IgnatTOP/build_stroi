import { Head, router, usePage } from '@inertiajs/react';
import { Edit, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/admin-layout';

interface Category {
    id: number;
    name: string;
}

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    old_price: number | null;
    unit: string;
    stock_quantity: number;
    in_stock: boolean;
    is_active: boolean;
    is_featured: boolean;
    category_id: number | null;
    category?: Category;
}

interface ProductsProps {
    products: {
        data: Product[];
        meta: { currentPage: number; lastPage: number; total: number };
    };
    filters: { search?: string };
    categories?: Category[];
}

const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

const emptyForm = {
    name: '', slug: '', description: '', price: 0, old_price: '', unit: 'шт',
    category_id: '', stock_quantity: 0, in_stock: true, is_active: true, is_featured: false,
};

export default function Products({ products, filters, categories = [] }: ProductsProps) {
    const { errors } = usePage().props as { errors?: Record<string, string> };
    const [search, setSearch] = useState(filters?.search || '');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Product | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [processing, setProcessing] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/admin/products', { search: search || undefined }, { preserveState: true });
    };

    const openCreate = () => {
        setEditing(null);
        setForm(emptyForm);
        setShowModal(true);
    };

    const openEdit = (product: Product) => {
        setEditing(product);
        setForm({
            name: product.name,
            slug: product.slug,
            description: product.description || '',
            price: product.price,
            old_price: product.old_price?.toString() || '',
            unit: product.unit,
            category_id: product.category_id?.toString() || '',
            stock_quantity: product.stock_quantity,
            in_stock: product.in_stock,
            is_active: product.is_active,
            is_featured: product.is_featured,
        });
        setShowModal(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        const data = {
            ...form,
            old_price: form.old_price ? Number(form.old_price) : null,
            category_id: form.category_id ? Number(form.category_id) : null,
        };

        if (editing) {
            router.put(`/admin/products/${editing.id}`, data, {
                onFinish: () => setProcessing(false),
                onSuccess: () => setShowModal(false),
            });
        } else {
            router.post('/admin/products', data, {
                onFinish: () => setProcessing(false),
                onSuccess: () => setShowModal(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Удалить товар?')) {
            router.delete(`/admin/products/${id}`);
        }
    };

    const handlePageChange = (page: number) => {
        router.get('/admin/products', { ...filters, page }, { preserveState: true });
    };

    const generateSlug = (name: string) => {
        return name.toLowerCase()
            .replace(/[а-яё]/g, (c) => {
                const m: Record<string, string> = {
                    а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',
                    н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',
                    ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',
                };
                return m[c] || c;
            })
            .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    };

    return (
        <AdminLayout>
            <Head title="Товары" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Товары</h1>
                        <p className="text-muted-foreground">Всего: {products?.meta?.total || 0}</p>
                    </div>
                    <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Добавить</Button>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Список товаров</CardTitle>
                            <form onSubmit={handleSearch} className="relative w-64">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input placeholder="Поиск..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </form>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b text-left text-sm text-muted-foreground">
                                        <th className="pb-3 font-medium">ID</th>
                                        <th className="pb-3 font-medium">Название</th>
                                        <th className="pb-3 font-medium">Категория</th>
                                        <th className="pb-3 font-medium">Цена</th>
                                        <th className="pb-3 font-medium">Остаток</th>
                                        <th className="pb-3 font-medium">Статус</th>
                                        <th className="pb-3 font-medium"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products?.data?.map((product) => (
                                        <tr key={product.id} className="border-b last:border-0">
                                            <td className="py-3 text-muted-foreground">#{product.id}</td>
                                            <td className="py-3 max-w-xs truncate font-medium">{product.name}</td>
                                            <td className="py-3 text-muted-foreground">{product.category?.name || '—'}</td>
                                            <td className="py-3">{formatPrice(product.price)}</td>
                                            <td className="py-3">{product.stock_quantity.toLocaleString('ru-RU')}</td>
                                            <td className="py-3">
                                                <Badge variant={product.is_active && product.in_stock ? 'default' : 'secondary'}>
                                                    {!product.is_active ? 'Скрыт' : product.in_stock ? 'Активен' : 'Нет в наличии'}
                                                </Badge>
                                            </td>
                                            <td className="py-3">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => openEdit(product)}>
                                                            <Edit className="mr-2 h-4 w-4" />Редактировать
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem asChild>
                                                            <a href={`/product/${product.slug}`} target="_blank">Просмотр</a>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(product.id)}>
                                                            <Trash2 className="mr-2 h-4 w-4" />Удалить
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {products?.meta?.lastPage > 1 && (
                            <div className="mt-4 flex justify-center gap-2">
                                <Button variant="outline" size="sm" disabled={products.meta.currentPage === 1} onClick={() => handlePageChange(products.meta.currentPage - 1)}>←</Button>
                                <span className="flex items-center px-3 text-sm">{products.meta.currentPage} / {products.meta.lastPage}</span>
                                <Button variant="outline" size="sm" disabled={products.meta.currentPage === products.meta.lastPage} onClick={() => handlePageChange(products.meta.currentPage + 1)}>→</Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader><DialogTitle>{editing ? 'Редактировать товар' : 'Новый товар'}</DialogTitle></DialogHeader>
                    {Object.keys(errors || {}).length > 0 && (
                        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-800 dark:bg-red-900/30 dark:text-red-400">
                            {Object.values(errors || {}).map((e, i) => <div key={i}>{e}</div>)}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Название *</Label>
                            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: editing ? form.slug : generateSlug(e.target.value) })} required />
                        </div>
                        {!editing && (
                            <div className="space-y-2">
                                <Label>Slug *</Label>
                                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required />
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label>Описание</Label>
                            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Цена *</Label>
                                <Input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Старая цена</Label>
                                <Input type="number" step="0.01" value={form.old_price} onChange={(e) => setForm({ ...form, old_price: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Единица *</Label>
                                <Input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Остаток</Label>
                                <Input type="number" value={form.stock_quantity} onChange={(e) => setForm({ ...form, stock_quantity: Number(e.target.value) })} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Категория *</Label>
                            <select className="w-full rounded-md border px-3 py-2" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} required>
                                <option value="">Выберите категорию</option>
                                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2">
                                <Switch checked={form.in_stock} onCheckedChange={(v) => setForm({ ...form, in_stock: v })} />
                                <Label>В наличии</Label>
                            </div>
                            <div className="flex items-center gap-2">
                                <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
                                <Label>Активен</Label>
                            </div>
                            <div className="flex items-center gap-2">
                                <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
                                <Label>Рекомендуемый</Label>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">Отмена</Button>
                            <Button type="submit" disabled={processing} className="flex-1">{processing ? 'Сохранение...' : 'Сохранить'}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
