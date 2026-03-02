import { Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle, Truck } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/20">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Контент */}
                    <div className="max-w-xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                            <Truck className="h-4 w-4" />
                            Бесплатная доставка от 50 000 ₽
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                            Строительные материалы{' '}
                            <span className="text-primary">с доставкой</span>
                        </h1>

                        <p className="mb-8 text-lg text-muted-foreground">
                            Более 10 000 товаров для строительства и ремонта. Работаем с частными лицами и организациями.
                            Гарантия качества на весь ассортимент.
                        </p>

                        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                            <Button size="lg" asChild>
                                <Link href="/catalog">
                                    Перейти в каталог
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/contacts">Связаться с нами</Link>
                            </Button>
                        </div>

                        {/* Преимущества */}
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-5 w-5 text-success" />
                                <span>Сертифицированная продукция</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-5 w-5 text-success" />
                                <span>Доставка по всей России</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-5 w-5 text-success" />
                                <span>Работаем с НДС</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-5 w-5 text-success" />
                                <span>Гарантия лучшей цены</span>
                            </div>
                        </div>
                    </div>

                    {/* Изображение */}
                    <div className="relative hidden lg:block">
                        <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/30 p-8">
                            <div className="flex h-full items-center justify-center">
                                <div className="text-center">
                                    <div className="mb-4 text-8xl">🏗️</div>
                                    <p className="text-lg font-medium text-muted-foreground">
                                        Качественные материалы для вашего проекта
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Декоративные элементы */}
                        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-2xl bg-primary/10" />
                        <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent/20" />
                    </div>
                </div>
            </div>
        </section>
    );
}
