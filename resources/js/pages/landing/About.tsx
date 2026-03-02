import { Head } from '@inertiajs/react';
import { Award, Building2, Truck, Users } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { LandingLayout } from '@/layouts/landing-layout';
import { CallToAction } from '@/widgets';

const stats = [
    { value: '14+', label: 'Лет на рынке', icon: Building2 },
    { value: '10 000+', label: 'Товаров в каталоге', icon: Award },
    { value: '5 000+', label: 'Довольных клиентов', icon: Users },
    { value: '50+', label: 'Городов доставки', icon: Truck },
];

export default function About() {
    return (
        <LandingLayout>
            <Head title="О компании" />

            <div className="container mx-auto px-4 py-12">
                {/* Заголовок */}
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold">О компании</h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        СтройМаркет — надёжный поставщик строительных материалов с 2010 года.
                        Мы помогаем строить дома, офисы и промышленные объекты по всей России.
                    </p>
                </div>

                {/* Статистика */}
                <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <Card key={index}>
                            <CardContent className="flex flex-col items-center p-6 text-center">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <stat.icon className="h-7 w-7" />
                                </div>
                                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                                <div className="text-muted-foreground">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* История */}
                <div className="mb-16 grid gap-8 lg:grid-cols-2">
                    <div>
                        <h2 className="mb-4 text-2xl font-bold">Наша история</h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                Компания СтройМаркет была основана в 2010 году группой профессионалов
                                строительной отрасли. Начав с небольшого склада в Москве, мы выросли
                                в крупную торговую сеть с филиалами по всей России.
                            </p>
                            <p>
                                Сегодня мы предлагаем более 10 000 наименований строительных материалов
                                от ведущих производителей. Наши клиенты — это частные застройщики,
                                строительные компании и промышленные предприятия.
                            </p>
                            <p>
                                Мы гордимся тем, что за годы работы помогли реализовать тысячи
                                строительных проектов — от небольших дачных домов до крупных
                                жилых комплексов.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center rounded-2xl bg-muted p-8">
                        <div className="text-center">
                            <div className="mb-4 text-8xl">🏢</div>
                            <p className="text-muted-foreground">Наш главный офис и склад</p>
                        </div>
                    </div>
                </div>

                {/* Преимущества */}
                <div className="mb-16">
                    <h2 className="mb-8 text-center text-2xl font-bold">Почему выбирают нас</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Качество продукции',
                                description: 'Работаем только с проверенными производителями. Вся продукция сертифицирована.',
                            },
                            {
                                title: 'Выгодные цены',
                                description: 'Прямые поставки от производителей позволяют предлагать конкурентные цены.',
                            },
                            {
                                title: 'Быстрая доставка',
                                description: 'Собственный автопарк обеспечивает доставку в кратчайшие сроки.',
                            },
                            {
                                title: 'Профессиональные консультации',
                                description: 'Наши специалисты помогут подобрать материалы под ваш проект.',
                            },
                            {
                                title: 'Гибкие условия оплаты',
                                description: 'Работаем с физическими и юридическими лицами, предоставляем отсрочку.',
                            },
                            {
                                title: 'Гарантия и возврат',
                                description: 'Гарантируем качество товара и возможность возврата в течение 14 дней.',
                            },
                        ].map((item, index) => (
                            <Card key={index}>
                                <CardContent className="p-6">
                                    <h3 className="mb-2 font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            <CallToAction />
        </LandingLayout>
    );
}
