import { Link, usePage } from '@inertiajs/react';
import { Menu, Moon, Phone, Scale, Search, ShoppingCart, Sun, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useCompare } from '@/hooks/use-compare';
import { navLinks, siteConfig } from '@/shared/config/site';

interface HeaderProps {
    cartCount?: number;
}

export function Header({ cartCount = 0 }: HeaderProps) {
    const { auth } = usePage<{ auth: { user: { name: string; role: string } | null } }>().props;
    const { count: compareCount } = useCompare();
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initial = stored || (prefersDark ? 'dark' : 'light');
        setTheme(initial);
        document.documentElement.classList.toggle('dark', initial === 'dark');
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/catalog?search=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            {/* Верхняя полоса - скрыта на мобильных */}
            <div className="hidden border-b bg-muted/50 sm:block">
                <div className="container mx-auto flex h-10 items-center justify-between px-4 text-sm">
                    <div className="flex items-center gap-4">
                        <span className="hidden text-muted-foreground md:inline">{siteConfig.workingHours}</span>
                        <span className="hidden text-muted-foreground lg:inline">{siteConfig.address}</span>
                    </div>
                    <a
                        href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}
                        className="flex items-center gap-2 font-semibold text-primary transition-colors hover:text-primary/80"
                        aria-label={`Позвонить: ${siteConfig.phone}`}
                    >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{siteConfig.phone}</span>
                    </a>
                </div>
            </div>

            {/* Основной хедер */}
            <div className="container mx-auto px-4">
                <div className="flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4">
                    {/* Логотип */}
                    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="СтройМаркет - На главную">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary sm:h-10 sm:w-10">
                            <span className="text-lg font-bold text-primary-foreground sm:text-xl">С</span>
                        </div>
                        <div className="hidden min-[400px]:block">
                            <div className="text-base font-bold leading-tight sm:text-lg">{siteConfig.name}</div>
                            <div className="hidden text-xs text-muted-foreground sm:block">Строительные материалы</div>
                        </div>
                    </Link>

                    {/* Навигация - десктоп */}
                    <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Основная навигация">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Поиск - десктоп */}
                    <form onSubmit={handleSearch} className="hidden flex-1 lg:block lg:max-w-sm xl:max-w-md">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="search"
                                placeholder="Поиск товаров..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Поиск товаров"
                            />
                        </div>
                    </form>

                    {/* Действия */}
                    <div className="flex items-center gap-1 sm:gap-2">
                        {/* Телефон - только мобильный */}
                        <Button variant="ghost" size="icon" className="sm:hidden" asChild>
                            <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} aria-label="Позвонить">
                                <Phone className="h-5 w-5" aria-hidden="true" />
                            </a>
                        </Button>

                        {/* Поиск мобильный */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label={searchOpen ? 'Закрыть поиск' : 'Открыть поиск'}
                            aria-expanded={searchOpen}
                        >
                            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                        </Button>

                        {/* Тема */}
                        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Сменить тему">
                            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </Button>

                        {/* Сравнение */}
                        <Button variant="ghost" size="icon" className="relative" asChild>
                            <Link href="/compare" aria-label={`Сравнение${compareCount > 0 ? `, ${compareCount} товаров` : ''}`}>
                                <Scale className="h-5 w-5" aria-hidden="true" />
                                {compareCount > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                        {compareCount > 99 ? '99+' : compareCount}
                                    </span>
                                )}
                            </Link>
                        </Button>

                        {/* Корзина */}
                        <Button variant="ghost" size="icon" className="relative" asChild>
                            <Link href="/cart" aria-label={`Корзина${cartCount > 0 ? `, ${cartCount} товаров` : ''}`}>
                                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                                {cartCount > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                        {cartCount > 99 ? '99+' : cartCount}
                                    </span>
                                )}
                            </Link>
                        </Button>

                        {/* Пользователь */}
                        {auth.user ? (
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="/profile" aria-label="Профиль">
                                    <User className="h-5 w-5" aria-hidden="true" />
                                </Link>
                            </Button>
                        ) : (
                            <Button variant="default" size="sm" asChild className="hidden sm:flex">
                                <Link href="/login">Войти</Link>
                            </Button>
                        )}

                        {/* Мобильное меню */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Открыть меню">
                                    <Menu className="h-5 w-5" aria-hidden="true" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72 sm:w-80">
                                <SheetTitle className="sr-only">Меню навигации</SheetTitle>
                                <nav className="mt-8 flex flex-col gap-1" aria-label="Мобильная навигация">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="rounded-md px-3 py-3 text-lg font-medium transition-colors hover:bg-accent hover:text-primary"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                    <Link
                                        href="/compare"
                                        className="flex items-center justify-between rounded-md px-3 py-3 text-lg font-medium transition-colors hover:bg-accent hover:text-primary"
                                    >
                                        <span>Сравнение</span>
                                        {compareCount > 0 && (
                                            <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                                                {compareCount > 99 ? '99+' : compareCount}
                                            </span>
                                        )}
                                    </Link>
                                    <div className="my-4 border-t" />
                                    {auth.user ? (
                                        <>
                                            <Link href="/profile" className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-accent">
                                                <User className="h-4 w-4" />
                                                <span>Профиль</span>
                                            </Link>
                                            {auth.user.role === 'admin' && (
                                                <Link href="/admin" className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-accent">
                                                    <span>Админ-панель</span>
                                                </Link>
                                            )}
                                        </>
                                    ) : (
                                        <Button asChild className="mt-2">
                                            <Link href="/login">Войти</Link>
                                        </Button>
                                    )}
                                    <div className="mt-4 text-sm text-muted-foreground">
                                        <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="flex items-center gap-2 py-2 font-semibold text-primary">
                                            <Phone className="h-4 w-4" />
                                            {siteConfig.phone}
                                        </a>
                                        <p className="py-1">{siteConfig.workingHours}</p>
                                    </div>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

                {/* Мобильный поиск */}
                {searchOpen && (
                    <form onSubmit={handleSearch} className="border-t py-3 lg:hidden">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="search"
                                placeholder="Поиск товаров..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                                aria-label="Поиск товаров"
                            />
                        </div>
                    </form>
                )}
            </div>
        </header>
    );
}
