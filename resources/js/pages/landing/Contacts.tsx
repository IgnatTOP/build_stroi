import { Head, router, usePage } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LandingLayout } from '@/layouts/landing-layout';
import { siteConfig } from '@/shared/config/site';

export default function Contacts() {
    const { flash, errors } = usePage().props as { flash?: { success?: string }; errors?: Record<string, string> };
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [processing, setProcessing] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        router.post('/contact', form, {
            onFinish: () => setProcessing(false),
            onSuccess: () => setForm({ name: '', phone: '', email: '', message: '' }),
        });
    };

    return (
        <LandingLayout>
            <Head title="Контакты" />

            <div className="container mx-auto px-4 py-12">
                <div className="mb-10 text-center">
                    <h1 className="mb-3 text-4xl font-bold">Контакты</h1>
                    <p className="text-lg text-muted-foreground">Свяжитесь с нами любым удобным способом</p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Контактная информация */}
                    <div className="space-y-6">
                        <Card>
                            <CardContent className="grid gap-6 p-6 sm:grid-cols-2">
                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Телефон</h3>
                                        <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="text-primary hover:underline">
                                            {siteConfig.phone}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Email</h3>
                                        <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                                            {siteConfig.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Адрес</h3>
                                        <p className="text-muted-foreground">{siteConfig.address}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Режим работы</h3>
                                        <p className="text-muted-foreground">{siteConfig.workingHours}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Карта */}
                        <Card className="overflow-hidden">
                            <div className="aspect-video flex items-center justify-center bg-muted">
                                <div className="text-center text-muted-foreground">
                                    <MapPin className="mx-auto mb-2 h-12 w-12" />
                                    <p>Здесь будет карта</p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Форма обратной связи */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Напишите нам</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {flash?.success && (
                                <div className="mb-4 rounded-lg bg-green-100 p-4 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    {flash.success}
                                </div>
                            )}
                            {Object.keys(errors || {}).length > 0 && (
                                <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                    {Object.values(errors || {}).map((error, i) => (
                                        <div key={i}>{error}</div>
                                    ))}
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Имя *</Label>
                                        <Input
                                            id="name"
                                            placeholder="Ваше имя"
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Телефон *</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            placeholder="+7 (___) ___-__-__"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="email@example.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Сообщение *</Label>
                                    <Textarea
                                        id="message"
                                        placeholder="Опишите ваш вопрос или запрос..."
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={processing}>
                                    {processing ? 'Отправка...' : 'Отправить сообщение'}
                                </Button>
                                <p className="text-center text-xs text-muted-foreground">
                                    Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                                </p>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </LandingLayout>
    );
}
