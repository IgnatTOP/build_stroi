import { Award, Clock, CreditCard, Headphones, Shield, Truck } from 'lucide-react';

const features = [
    {
        icon: Truck,
        title: 'Быстрая доставка',
        description: 'Доставим заказ в течение 24 часов по Москве и области',
    },
    {
        icon: Shield,
        title: 'Гарантия качества',
        description: 'Вся продукция сертифицирована и соответствует ГОСТ',
    },
    {
        icon: CreditCard,
        title: 'Удобная оплата',
        description: 'Наличные, карты, безналичный расчёт для юр. лиц',
    },
    {
        icon: Award,
        title: 'Лучшие цены',
        description: 'Работаем напрямую с производителями без посредников',
    },
    {
        icon: Clock,
        title: '14 лет на рынке',
        description: 'Опыт и надёжность, проверенные временем',
    },
    {
        icon: Headphones,
        title: 'Поддержка 24/7',
        description: 'Консультации и помощь в выборе материалов',
    },
];

export function Features() {
    return (
        <section className="border-y bg-muted/30 py-16">
            <div className="container mx-auto px-4">
                <div className="mb-10 text-center">
                    <h2 className="mb-3 text-3xl font-bold">Почему выбирают нас</h2>
                    <p className="text-muted-foreground">
                        Мы делаем всё, чтобы ваша стройка прошла без проблем
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="mb-1 font-semibold">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
