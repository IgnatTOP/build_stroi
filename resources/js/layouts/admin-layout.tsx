import { Link, usePage } from '@inertiajs/react';
import {
    FolderTree,
    LayoutDashboard,
    LogOut,
    MessageSquare,
    Package,
    ShoppingCart,
} from 'lucide-react';
import { type PropsWithChildren } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import { siteConfig } from '@/shared/config/site';

const menuItems = [
    { title: 'Дашборд', href: '/admin', icon: LayoutDashboard },
    { title: 'Заказы', href: '/admin/orders', icon: ShoppingCart },
    { title: 'Заявки', href: '/admin/contacts', icon: MessageSquare },
    { title: 'Товары', href: '/admin/products', icon: Package },
    { title: 'Категории', href: '/admin/categories', icon: FolderTree },
];

export function AdminLayout({ children }: PropsWithChildren) {
    const { auth } = usePage<{ auth: { user: { name: string; email: string } } }>().props;
    const currentPath = window.location.pathname;

    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader className="border-b p-4">
                    <Link href="/admin" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                            <span className="text-sm font-bold text-primary-foreground">С</span>
                        </div>
                        <div>
                            <div className="font-semibold">{siteConfig.name}</div>
                            <div className="text-xs text-muted-foreground">Админ-панель</div>
                        </div>
                    </Link>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Меню</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {menuItems.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={currentPath === item.href}
                                        >
                                            <Link href={item.href}>
                                                <item.icon className="h-4 w-4" />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>

                <SidebarFooter className="border-t p-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="w-full justify-start gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>
                                        {auth.user.name.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-medium">{auth.user.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                        {auth.user.email}
                                    </div>
                                </div>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-56">
                            <DropdownMenuItem asChild>
                                <Link href="/settings/profile">Профиль</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link href="/">На сайт</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href="/logout" method="post" as="button" className="w-full">
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Выйти
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarFooter>
            </Sidebar>

            <SidebarInset>
                <header className="flex h-14 items-center gap-4 border-b px-6">
                    <SidebarTrigger />
                </header>
                <main className="flex-1 p-6">{children}</main>
            </SidebarInset>
        </SidebarProvider>
    );
}
