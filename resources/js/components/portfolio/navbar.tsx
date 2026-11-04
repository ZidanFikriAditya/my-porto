import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Menu, X, Shield } from 'lucide-react';
import { Magnetic } from './magnetic-button';
import { translations } from '@/lib/i18n';
import type { Locale, ProfileSetting } from '@/types/portfolio';

interface NavbarProps {
    profile: ProfileSetting;
    locale: Locale;
    onLocaleChange: (newLocale: Locale) => void;
    isAuthenticated?: boolean;
    onHireMeClick?: () => void;
}

export function Navbar({
    profile,
    locale,
    onLocaleChange,
    isAuthenticated,
    onHireMeClick,
}: NavbarProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const t = translations[locale];

    const navItems = [
        { label: t.nav.projects, href: '#projects' },
        { label: t.nav.experience, href: '#experience' },
        { label: t.nav.education, href: '#education' },
        { label: t.nav.skills, href: '#skills' },
        { label: t.nav.about, href: '#about' },
    ];

    const scrollTo = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const logoSrc = profile.logo_url || '/images/zidev-logo.png';

    return (
        <header className="fixed top-4 left-0 right-0 z-40 px-3 sm:px-6 flex justify-center">
            <nav className="w-full max-w-6xl bg-[#091536]/90 backdrop-blur-xl rounded-2xl md:rounded-full border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.5)] px-4 py-2.5 sm:px-6 sm:py-3 transition-all duration-300">
                <div className="flex items-center justify-between gap-2">
                    {/* Brand / Logo */}
                    <a
                        href="#hero"
                        className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
                    >
                        <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-white/10 p-1 flex items-center justify-center backdrop-blur-xs border border-white/20 transition-transform group-hover:scale-105 duration-200 shadow-xs">
                            <img
                                src={logoSrc}
                                alt="ZIDEV Logo"
                                className="h-full w-full object-contain"
                            />
                        </div>
                        <div className="text-xs sm:text-sm tracking-wider uppercase text-white select-none flex items-center">
                            <span className="font-extrabold tracking-widest text-white drop-shadow-xs">
                                {profile.brand_title || 'ZIDEV'}
                            </span>
                            <span className="hidden sm:inline-block text-[10px] text-sky-300/80 font-semibold ml-2 border-l border-white/20 pl-2 tracking-wider">
                                WEBSITE DEV
                            </span>
                        </div>
                    </a>

                    {/* Desktop Center Links (Biru Dongker + Putih Theme) */}
                    <div className="hidden lg:flex items-center gap-1 font-medium text-[11px] xl:text-xs uppercase tracking-widest text-white/80">
                        {navItems.map((item, idx) => (
                            <span key={item.href} className="inline-flex items-center">
                                <a
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo(item.href);
                                    }}
                                    className="px-2.5 py-1 text-white/80 transition-colors hover:text-white font-semibold tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-white after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center"
                                >
                                    {item.label}
                                </a>
                                {idx < navItems.length - 1 && (
                                    <span className="text-white/20 select-none mx-1.5 font-light">
                                        /
                                    </span>
                                )}
                            </span>
                        ))}
                    </div>

                    {/* Right Action Bar */}
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        {/* Language Selector */}
                        <div className="flex items-center bg-white/10 p-0.5 rounded-full border border-white/15 text-[11px] font-bold tracking-wider">
                            <button
                                type="button"
                                onClick={() => onLocaleChange('en')}
                                className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                                    locale === 'en'
                                        ? 'bg-white text-[#091536] shadow-xs font-black'
                                        : 'text-white/70 hover:text-white'
                                }`}
                                aria-label="Switch to English"
                            >
                                EN
                            </button>
                            <button
                                type="button"
                                onClick={() => onLocaleChange('id')}
                                className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                                    locale === 'id'
                                        ? 'bg-white text-[#091536] shadow-xs font-black'
                                        : 'text-white/70 hover:text-white'
                                }`}
                                aria-label="Ganti ke Bahasa Indonesia"
                            >
                                ID
                            </button>
                        </div>

                        {/* Admin Link if Authenticated */}
                        {isAuthenticated ? (
                            <Link
                                href="/admin/dashboard"
                                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 text-white hover:bg-white/30 transition-colors border border-white/20 shadow-xs"
                                title="Go to Admin Dashboard"
                            >
                                <Shield className="w-3.5 h-3.5" />
                                <span>{t.nav.dashboard}</span>
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="hidden sm:inline-flex text-white/50 hover:text-white p-1.5 transition-colors"
                                title="Admin Login"
                            >
                                <Shield className="w-4 h-4" />
                            </Link>
                        )}

                        {/* "HIRE ME" Crisp White Magnetic Button */}
                        <Magnetic strength={0.4}>
                            <button
                                type="button"
                                onClick={onHireMeClick || (() => scrollTo('#contact'))}
                                className="inline-flex items-center justify-center rounded-full bg-white text-[#070e24] px-4 sm:px-6 py-1.5 sm:py-2 text-[11px] sm:text-xs font-black uppercase tracking-widest transition-all duration-300 hover:bg-sky-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.45)] active:scale-95 cursor-pointer"
                            >
                                {t.nav.hireMe}
                            </button>
                        </Magnetic>

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-1.5 rounded-xl text-white hover:bg-white/10 transition-colors"
                            aria-label="Toggle navigation menu"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileOpen && (
                    <div className="lg:hidden mt-3 pt-3 border-t border-white/15 flex flex-col gap-2 pb-2">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo(item.href);
                                }}
                                className="px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                            >
                                <span>{item.label}</span>
                                <span className="text-sky-300">→</span>
                            </a>
                        ))}
                        {isAuthenticated && (
                            <Link
                                href="/admin/dashboard"
                                className="px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 flex items-center gap-2"
                            >
                                <Shield className="w-4 h-4" />
                                <span>{t.nav.dashboard}</span>
                            </Link>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
}
