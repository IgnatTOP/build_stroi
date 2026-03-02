export const siteConfig = {
    name: 'СтройМаркет',
    description: 'Интернет-магазин строительных материалов',
    phone: '+7 (800) 123-45-67',
    email: 'info@stroymarket.ru',
    address: 'г. Москва, ул. Строителей, д. 1',
    workingHours: 'Пн-Пт: 8:00-20:00, Сб-Вс: 9:00-18:00',
    social: {
        telegram: 'https://t.me/stroymarket',
        whatsapp: 'https://wa.me/78001234567',
        vk: 'https://vk.com/stroymarket',
    },
} as const;

export const navLinks = [
    { label: 'Каталог', href: '/catalog' },
    { label: 'Проекты домов', href: '/projects' },
    { label: 'Акции', href: '/sales' },
    { label: 'Доставка', href: '/delivery' },
    { label: 'О компании', href: '/about' },
    { label: 'Контакты', href: '/contacts' },
] as const;

export const categories = [
    { id: 1, name: 'Кирпич и блоки', slug: 'kirpich', icon: 'Blocks' },
    { id: 2, name: 'Сухие смеси', slug: 'smesi', icon: 'Package' },
    { id: 3, name: 'Пиломатериалы', slug: 'pilomaterialy', icon: 'TreePine' },
    { id: 4, name: 'Кровля', slug: 'krovlya', icon: 'Home' },
    { id: 5, name: 'Изоляция', slug: 'izolyaciya', icon: 'Layers' },
    { id: 6, name: 'Инструменты', slug: 'instrumenty', icon: 'Wrench' },
    { id: 7, name: 'Крепёж', slug: 'krepezh', icon: 'Hammer' },
    { id: 8, name: 'Электрика', slug: 'elektrika', icon: 'Zap' },
] as const;
