import { type PropsWithChildren } from 'react';

import { Footer, Header } from '@/widgets';

export function LandingLayout({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
