import { ArrowUp } from 'lucide-react';
import { translations } from '@/lib/i18n';
import type { Locale, ProfileSetting } from '@/types/portfolio';

interface FooterProps {
    profile: ProfileSetting;
    locale: Locale;
}

export function Footer({ profile, locale }: FooterProps) {
    const t = translations[locale];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const logoSrc = profile.logo_url || '/images/zidev-logo.png';

    return (
        <footer className="bg-[#030612] text-slate-400 py-12 px-4 sm:px-8 border-t border-white/10">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Brand info with ZIDEV Logo */}
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-white/10 p-1 flex items-center justify-center border border-white/20 shadow-xs">
                        <img
                            src={logoSrc}
                            alt="ZIDEV Logo"
                            className="max-h-full max-w-full object-contain"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs uppercase tracking-wider font-black text-white">
                            {profile.brand_title || 'ZIDEV'}
                        </span>
                        <span className="text-[10px] text-sky-300/80 font-medium tracking-widest">
                            WEBSITE DEVELOPMENT
                        </span>
                    </div>
                </div>

                {/* Rights & Tech credits */}
                <div className="text-center sm:text-left text-xs space-y-1 text-slate-400">
                    <p>© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</p>
                    <p className="text-[11px] text-slate-400 font-light">{t.footer.builtWith}</p>
                </div>

                {/* Back to top button */}
                <button
                    type="button"
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#04091a] text-xs font-bold hover:bg-sky-100 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all cursor-pointer"
                >
                    <span>{t.footer.backToTop}</span>
                    <ArrowUp className="w-3.5 h-3.5" />
                </button>
            </div>
        </footer>
    );
}
