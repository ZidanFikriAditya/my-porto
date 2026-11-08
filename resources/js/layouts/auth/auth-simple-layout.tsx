import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-[#060d21] text-white flex flex-col justify-between items-center px-4 py-8 sm:py-12 selection:bg-white selection:text-[#060d21]">
            {/* Top Navigation */}
            <header className="w-full max-w-sm flex items-center justify-between text-xs text-slate-400">
                <Link
                    href={home()}
                    className="hover:text-white transition-colors"
                >
                    ← Back to portfolio
                </Link>
                <span className="text-slate-500 font-medium">ZIDEV Studio</span>
            </header>

            {/* Center Login Container */}
            <main className="w-full max-w-sm my-auto py-6">
                <div className="bg-[#091538] border border-white/10 rounded-2xl p-7 sm:p-8 space-y-6">
                    {/* Brand mark & title */}
                    <div className="space-y-4">
                        <Link href={home()} className="inline-block">
                            <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 p-2 flex items-center justify-center">
                                <img
                                    src="/images/zidev-logo.png"
                                    alt="ZIDEV Logo"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        </Link>

                        <div className="space-y-1">
                            {title && (
                                <h1 className="text-lg font-semibold text-white tracking-tight">
                                    {title}
                                </h1>
                            )}
                            {description && (
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Form content */}
                    {children}
                </div>
            </main>

            {/* Clean Understated Footer */}
            <footer className="text-xs text-slate-500 text-center">
                Restricted access · ZIDEV administrators only
            </footer>
        </div>
    );
}
