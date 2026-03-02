import { Link } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';

import { siteConfig } from '@/shared/config/site';

export function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="container mx-auto px-4 py-12">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* О компании */}
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <span className="text-xl font-bold text-primary-foreground">С</span>
                            </div>
                            <span className="text-lg font-bold">{siteConfig.name}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Надёжный поставщик строительных материалов с 2010 года. Качество, проверенное временем.
                        </p>
                    </div>

                    {/* Каталог */}
                    <div>
                        <h3 className="mb-4 font-semibold">Каталог</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/catalog/kirpich" className="text-muted-foreground hover:text-primary">
                                    Кирпич и блоки
                                </Link>
                            </li>
                            <li>
                                <Link href="/catalog/smesi" className="text-muted-foreground hover:text-primary">
                                    Сухие смеси
                                </Link>
                            </li>
                            <li>
                                <Link href="/catalog/pilomaterialy" className="text-muted-foreground hover:text-primary">
                                    Пиломатериалы
                                </Link>
                            </li>
                            <li>
                                <Link href="/catalog/krovlya" className="text-muted-foreground hover:text-primary">
                                    Кровля
                                </Link>
                            </li>
                            <li>
                                <Link href="/catalog" className="font-medium text-primary hover:text-primary/80">
                                    Весь каталог →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Информация */}
                    <div>
                        <h3 className="mb-4 font-semibold">Информация</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/about" className="text-muted-foreground hover:text-primary">
                                    О компании
                                </Link>
                            </li>
                            <li>
                                <Link href="/delivery" className="text-muted-foreground hover:text-primary">
                                    Доставка и оплата
                                </Link>
                            </li>
                            <li>
                                <Link href="/warranty" className="text-muted-foreground hover:text-primary">
                                    Гарантия и возврат
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacts" className="text-muted-foreground hover:text-primary">
                                    Контакты
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Контакты */}
                    <div>
                        <h3 className="mb-4 font-semibold">Контакты</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <div>
                                    <a
                                        href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}
                                        className="font-semibold hover:text-primary"
                                    >
                                        {siteConfig.phone}
                                    </a>
                                    <div className="text-muted-foreground">{siteConfig.workingHours}</div>
                                </div>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                                    {siteConfig.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <span className="text-muted-foreground">{siteConfig.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Копирайт */}
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} {siteConfig.name}. Все права защищены.</p>
                </div>
            </div>
        </footer>
    );
}
