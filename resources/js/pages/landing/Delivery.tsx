import { Head } from '@inertiajs/react';
import { CheckCircle, CreditCard, MapPin, Truck } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LandingLayout } from '@/layouts/landing-layout';
import { CallToAction } from '@/widgets';

export default function Delivery() {
    return (
        <LandingLayout>
            <Head title="Доставка и оплата" />

            <div className="container mx-auto px-4 py-12">
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold">Доставка и оплата</h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Удобные способы доставки и оплаты для частных лиц и организаций
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Доставка */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Truck className="h-6 w-6" />
                                </div>
                                <CardTitle>Доставка</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="mb-3 font-semibold">По Москве и области</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Бесплатная доставка при заказе от 50 000 ₽</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Доставка в течение 24 часов</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Разгрузка манипулятором</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">По России</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Доставка транспортными компаниями</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Расчёт стоимости индивидуально</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Отслеживание груза онлайн</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">Самовывоз</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                        <span>г. Москва, ул. Строителей, д. 1</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Пн-Пт: 8:00-20:00, Сб-Вс: 9:00-18:00</span>
                                    </li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Оплата */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <CardTitle>Оплата</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="mb-3 font-semibold">Для физических лиц</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Наличными при получении</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Банковской картой онлайн</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Перевод на карту Сбербанка</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">Для юридических лиц</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Безналичный расчёт с НДС</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Отсрочка платежа до 30 дней</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                                        <span>Полный пакет документов</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="rounded-lg bg-muted p-4">
                                <p className="text-sm text-muted-foreground">
                                    Для постоянных клиентов действуют специальные условия оплаты.
                                    Свяжитесь с менеджером для уточнения деталей.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Тарифы доставки */}
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Тарифы на доставку по Москве и области</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b text-left">
                                        <th className="pb-3 font-semibold">Зона доставки</th>
                                        <th className="pb-3 font-semibold">До 5 тонн</th>
                                        <th className="pb-3 font-semibold">5-10 тонн</th>
                                        <th className="pb-3 font-semibold">10-20 тонн</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b">
                                        <td className="py-3">Москва (в пределах МКАД)</td>
                                        <td className="py-3">2 500 ₽</td>
                                        <td className="py-3">3 500 ₽</td>
                                        <td className="py-3">5 000 ₽</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-3">До 30 км от МКАД</td>
                                        <td className="py-3">3 500 ₽</td>
                                        <td className="py-3">4 500 ₽</td>
                                        <td className="py-3">6 500 ₽</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-3">30-50 км от МКАД</td>
                                        <td className="py-3">4 500 ₽</td>
                                        <td className="py-3">6 000 ₽</td>
                                        <td className="py-3">8 000 ₽</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3">Более 50 км</td>
                                        <td className="py-3" colSpan={3}>По договорённости</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <CallToAction />
        </LandingLayout>
    );
}
