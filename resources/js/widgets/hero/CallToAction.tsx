import { Link } from '@inertiajs/react';
import { Phone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { siteConfig } from '@/shared/config/site';

export function CallToAction() {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 text-primary-foreground md:p-12">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                            Нужна консультация?
                        </h2>
                        <p className="mb-8 text-lg opacity-90">
                            Наши специалисты помогут подобрать материалы для вашего проекта и рассчитают
                            необходимое количество
                        </p>
                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button size="lg" variant="secondary" asChild>
                                <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}>
                                    <Phone className="mr-2 h-5 w-5" />
                                    {siteConfig.phone}
                                </a>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                                asChild
                            >
                                <Link href="/contacts">Оставить заявку</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
