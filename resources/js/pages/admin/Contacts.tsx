import { Head, router } from '@inertiajs/react';
import { Check, Trash2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminLayout } from '@/layouts/admin-layout';

interface Contact {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
}

interface ContactsProps {
    contacts: {
        data: Contact[];
        meta: { currentPage: number; lastPage: number; total: number };
    };
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function Contacts({ contacts }: ContactsProps) {
    const handleMarkRead = (id: number) => {
        router.put(`/admin/contacts/${id}/read`);
    };

    const handleDelete = (id: number) => {
        if (confirm('Удалить заявку?')) {
            router.delete(`/admin/contacts/${id}`);
        }
    };

    const handlePageChange = (page: number) => {
        router.get('/admin/contacts', { page }, { preserveState: true });
    };

    return (
        <AdminLayout>
            <Head title="Заявки" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Заявки с сайта</h1>
                    <p className="text-muted-foreground">Всего: {contacts?.meta?.total || 0}</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Список заявок</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {contacts?.data?.length > 0 ? (
                            <div className="space-y-4">
                                {contacts.data.map((contact) => (
                                    <div key={contact.id} className={`rounded-lg border p-4 ${!contact.is_read ? 'bg-blue-50 dark:bg-blue-950/20' : ''}`}>
                                        <div className="mb-2 flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold">{contact.name}</span>
                                                    {!contact.is_read && <Badge>Новая</Badge>}
                                                </div>
                                                <div className="text-sm text-muted-foreground">
                                                    {contact.phone} {contact.email && `• ${contact.email}`}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-muted-foreground">{formatDate(contact.created_at)}</span>
                                                {!contact.is_read && (
                                                    <Button variant="ghost" size="icon" onClick={() => handleMarkRead(contact.id)} title="Отметить прочитанной">
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(contact.id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <p className="whitespace-pre-wrap text-sm">{contact.message}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="py-8 text-center text-muted-foreground">Заявок пока нет</p>
                        )}

                        {contacts?.meta?.lastPage > 1 && (
                            <div className="mt-4 flex justify-center gap-2">
                                <Button variant="outline" size="sm" disabled={contacts.meta.currentPage === 1} onClick={() => handlePageChange(contacts.meta.currentPage - 1)}>←</Button>
                                <span className="flex items-center px-3 text-sm">{contacts.meta.currentPage} / {contacts.meta.lastPage}</span>
                                <Button variant="outline" size="sm" disabled={contacts.meta.currentPage === contacts.meta.lastPage} onClick={() => handlePageChange(contacts.meta.currentPage + 1)}>→</Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
