import { Link } from '@inertiajs/react';
import { Building2 } from 'lucide-react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/30 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 font-bold text-xl text-primary"
                        >
                            <Building2 className="h-8 w-8" />
                            <span>СтройМаркет</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-semibold">{title}</h1>
                            <p className="text-sm text-muted-foreground">
                                {description}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        {children}
                    </div>

                    <p className="text-center text-xs text-muted-foreground">
                        <Link href="/" className="hover:text-primary">
                            ← Вернуться на главную
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
