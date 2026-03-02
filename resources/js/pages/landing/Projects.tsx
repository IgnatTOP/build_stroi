import { Link, router } from '@inertiajs/react';
import { CheckCircle2, ChevronRight, ClipboardList, Home, ShoppingCart } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { LandingLayout } from '@/layouts/landing-layout';
import { Seo } from '@/shared/components/Seo';
import type { Product } from '@/shared/types';

interface ProjectItem {
    product_id: number;
    quantity: number;
}

interface HouseProject {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    area: number;
    floors: number;
    bedrooms: number;
    bathrooms: number;
    highlights: string[];
    items: ProjectItem[];
}

interface ProjectsProps {
    projects: HouseProject[];
    products: Product[];
}

type ToastState = {
    type: 'success' | 'error';
    title: string;
    description?: string;
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(price);
};

export default function Projects({ projects, products }: ProjectsProps) {
    const [addingProjectId, setAddingProjectId] = useState<string | null>(null);
    const [toast, setToast] = useState<ToastState | null>(null);

    const productMap = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);

    useEffect(() => {
        if (!toast) return;
        const timeout = window.setTimeout(() => setToast(null), 4000);
        return () => window.clearTimeout(timeout);
    }, [toast]);

    const addProjectToCart = (project: HouseProject) => {
        if (addingProjectId) return;
        setAddingProjectId(project.id);
        setToast(null);

        const items = project.items;

        const addNext = (index: number) => {
            if (index >= items.length) {
                setToast({
                    type: 'success',
                    title: 'Комплект добавлен в корзину',
                    description: 'Все позиции проекта добавлены. Вы можете оформить заказ в корзине.',
                });
                setAddingProjectId(null);
                return;
            }

            const item = items[index];
            router.post(
                '/cart/add',
                { product_id: item.product_id, quantity: item.quantity },
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => addNext(index + 1),
                    onError: (errors) => {
                        const message = Object.values(errors || {}).join(' ') || 'Проверьте наличие товаров и повторите попытку.';
                        setToast({
                            type: 'error',
                            title: 'Не удалось добавить комплект',
                            description: message,
                        });
                        setAddingProjectId(null);
                    },
                },
            );
        };

        addNext(0);
    };

    const getProjectTotal = (project: HouseProject) => {
        return project.items.reduce((sum, item) => {
            const product = productMap.get(item.product_id);
            return sum + (product?.price || 0) * item.quantity;
        }, 0);
    };

    return (
        <LandingLayout>
            <Seo
                title="Проекты домов"
                description="Готовые проекты домов с подбором материалов. Один клик — и весь комплект в корзине."
                keywords="проекты домов, комплект материалов, купить материалы для дома"
            />

            <div className="container mx-auto px-4 py-8 sm:py-12">
                <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <nav className="mb-3 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Хлебные крошки">
                            <Link href="/" className="hover:text-primary">Главная</Link>
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            <span className="text-foreground">Проекты домов</span>
                        </nav>
                        <h1 className="text-3xl font-bold sm:text-4xl">Проекты домов</h1>
                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                            Выберите проект, и мы автоматически добавим в корзину все необходимые позиции из комплекта.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button asChild variant="outline">
                            <Link href="/catalog">Посмотреть каталог</Link>
                        </Button>
                        <Button asChild>
                            <Link href="#projects">Выбрать проект</Link>
                        </Button>
                    </div>
                </div>

                <div className="mb-10 grid gap-4 md:grid-cols-3">
                    {[
                        {
                            title: 'Шаг 1. Выберите проект',
                            description: 'Подберите подходящий метраж и планировку.',
                            icon: Home,
                        },
                        {
                            title: 'Шаг 2. Добавьте комплект',
                            description: 'Нажмите кнопку, и товары окажутся в корзине.',
                            icon: ClipboardList,
                        },
                        {
                            title: 'Шаг 3. Оформите заказ',
                            description: 'Перейдите в корзину и укажите данные доставки.',
                            icon: ShoppingCart,
                        },
                    ].map((step) => (
                        <Card key={step.title} className="h-full">
                            <CardContent className="flex gap-3 p-4 sm:p-5">
                                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <step.icon className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <p className="font-semibold">{step.title}</p>
                                    <p className="text-sm text-muted-foreground">{step.description}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {toast && (
                    <div
                        className="fixed right-4 top-20 z-50 w-[92vw] max-w-sm rounded-lg border border-border/60 bg-background p-4 shadow-lg"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="flex items-start gap-3">
                            <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${toast.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                                <p className="font-semibold">{toast.title}</p>
                                {toast.description && <p className="text-sm text-muted-foreground">{toast.description}</p>}
                                {toast.type === 'success' && (
                                    <Button asChild size="sm" className="mt-3">
                                        <Link href="/cart">Перейти в корзину</Link>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <section id="projects" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {projects.map((project) => {
                        const total = getProjectTotal(project);
                        return (
                            <Card key={project.id} className="flex h-full flex-col">
                                <CardHeader>
                                    <div className="flex items-center justify-between gap-2">
                                        <CardTitle className="text-xl">{project.title}</CardTitle>
                                        <Badge variant="secondary">{project.area} м²</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                                </CardHeader>
                                <CardContent className="flex-1 space-y-4">
                                    <p className="text-sm text-muted-foreground">{project.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="outline">{project.floors} этаж(а)</Badge>
                                        <Badge variant="outline">{project.bedrooms} спальни</Badge>
                                        <Badge variant="outline">{project.bathrooms} санузла</Badge>
                                    </div>
                                    <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
                                        <p className="text-sm font-semibold">Почему этот проект</p>
                                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                                            {project.highlights.map((item) => (
                                                <li key={item} className="flex items-start gap-2">
                                                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">Состав комплекта</p>
                                        <div className="mt-2 space-y-2">
                                            {project.items.map((item, index) => {
                                                const product = productMap.get(item.product_id);
                                                return (
                                                    <div key={`${project.id}-${item.product_id}-${index}`} className="flex items-start justify-between gap-3 text-sm">
                                                        <div className="min-w-0">
                                                            <p className="line-clamp-2 font-medium">
                                                                {product ? product.name : `Товар #${item.product_id}`}
                                                            </p>
                                                            {product?.unit && <p className="text-xs text-muted-foreground">Ед. изм.: {product.unit}</p>}
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="font-semibold">× {item.quantity}</p>
                                                            {product && (
                                                                <p className="text-xs text-muted-foreground">{formatPrice(product.price * item.quantity)}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Оценка комплекта</span>
                                        <span className="text-lg font-bold text-primary">{formatPrice(total)}</span>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex flex-col gap-2">
                                    <Button
                                        className="w-full"
                                        onClick={() => addProjectToCart(project)}
                                        disabled={addingProjectId === project.id}
                                    >
                                        <ShoppingCart className="mr-2 h-4 w-4" aria-hidden="true" />
                                        {addingProjectId === project.id ? 'Добавляем комплект...' : 'Добавить комплект в корзину'}
                                    </Button>
                                    <p className="text-center text-xs text-muted-foreground">
                                        Все позиции автоматически добавятся в корзину.
                                    </p>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </section>
            </div>
        </LandingLayout>
    );
}
