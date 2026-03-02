import { Head, router, usePage } from '@inertiajs/react';
import { Edit, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { AdminLayout } from '@/layouts/admin-layout';

interface Category {
    id: number;
    name: string;
    slug: string;
    sort_order: number;
    is_active: boolean;
    products_count: number;
}

interface CategoriesProps {
    categories: Category[];
}

const emptyForm = { name: '', slug: '', sort_order: 0, is_active: true };

export default function Categories({ categories }: CategoriesProps) {
    const { errors } = usePage().props as { errors?: Record<string, string> };
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Category | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [processing, setProcessing] = useState(false);

    const openCreate = () => {
        setEditing(null);
        setForm(emptyForm);
        setShowModal(true);
    };

    const openEdit = (category: Category) => {
        setEditing(category);
        setForm({
            name: category.name,
            slug: category.slug,
            sort_order: category.sort_order,
            is_active: category.is_active,
        });
        setShowModal(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        if (editing) {
            router.put(`/admin/categories/${editing.id}`, form, {
                onFinish: () => setProcessing(false),
                onSuccess: () => setShowModal(false),
            });
        } else {
            router.post('/admin/categories', form, {
                onFinish: () => setProcessing(false),
                onSuccess: () => setShowModal(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Удалить категорию? Все товары в ней останутся без категории.')) {
            router.delete(`/admin/categories/${id}`);
        }
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/[а-яё]/g, (char) => {
                const map: Record<string, string> = {
                    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh',
                    з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
                    п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts',
                    ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
                };
                return map[char] || char;
            })
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    };

    return (
        <AdminLayout>
            <Head title="Категории" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Категории</h1>
                        <p className="text-muted-foreground">Всего: {categories?.length || 0}</p>
                    </div>
                    <Button onClick={openCreate}>
                        <Plus className="mr-2 h-4 w-4" />
                        Добавить
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Список категорий</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {categories?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b text-left text-sm text-muted-foreground">
                                            <th className="pb-3 font-medium">ID</th>
                                            <th className="pb-3 font-medium">Название</th>
                                            <th className="pb-3 font-medium">Slug</th>
                                            <th className="pb-3 font-medium">Товаров</th>
                                            <th className="pb-3 font-medium">Порядок</th>
                                            <th className="pb-3 font-medium">Статус</th>
                                            <th className="pb-3 font-medium"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.map((category) => (
                                            <tr key={category.id} className="border-b last:border-0">
                                                <td className="py-3 text-muted-foreground">#{category.id}</td>
                                                <td className="py-3 font-medium">{category.name}</td>
                                                <td className="py-3 text-sm text-muted-foreground">{category.slug}</td>
                                                <td className="py-3">{category.products_count}</td>
                                                <td className="py-3">{category.sort_order}</td>
                                                <td className="py-3">
                                                    <Badge variant={category.is_active ? 'default' : 'secondary'}>
                                                        {category.is_active ? 'Активна' : 'Скрыта'}
                                                    </Badge>
                                                </td>
                                                <td className="py-3">
                                                    <div className="flex gap-1">
                                                        <Button variant="ghost" size="icon" onClick={() => openEdit(category)}>
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="text-destructive hover:text-destructive"
                                                            onClick={() => handleDelete(category.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="py-8 text-center text-muted-foreground">Категорий пока нет</p>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editing ? 'Редактировать категорию' : 'Новая категория'}</DialogTitle>
                    </DialogHeader>
                    {Object.keys(errors || {}).length > 0 && (
                        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-800 dark:bg-red-900/30 dark:text-red-400">
                            {Object.values(errors || {}).map((error, i) => (
                                <div key={i}>{error}</div>
                            ))}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Название *</Label>
                            <Input
                                id="name"
                                value={form.name}
                                onChange={(e) => {
                                    const name = e.target.value;
                                    setForm({ ...form, name, slug: editing ? form.slug : generateSlug(name) });
                                }}
                                required
                            />
                        </div>
                        {!editing && (
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug *</Label>
                                <Input
                                    id="slug"
                                    value={form.slug}
                                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                                    required
                                />
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="sort_order">Порядок сортировки</Label>
                            <Input
                                id="sort_order"
                                type="number"
                                value={form.sort_order}
                                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Switch
                                id="is_active"
                                checked={form.is_active}
                                onCheckedChange={(checked) => setForm({ ...form, is_active: checked })}
                            />
                            <Label htmlFor="is_active">Активна</Label>
                        </div>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">
                                Отмена
                            </Button>
                            <Button type="submit" disabled={processing} className="flex-1">
                                {processing ? 'Сохранение...' : 'Сохранить'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
