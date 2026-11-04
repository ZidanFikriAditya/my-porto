import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, ProfileSetting } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
    profile: ProfileSetting;
    locale: Locale;
}

export function HeroSection({ profile, locale }: HeroSectionProps) {
    const heroRef = useRef<HTMLElement>(null);
    const bigTextRef = useRef<HTMLDivElement>(null);
    const portraitRef = useRef<HTMLDivElement>(null);
    const leftTextRef = useRef<HTMLDivElement>(null);
    const scrollIndicatorRef = useRef<HTMLDivElement>(null);
    const svgArcsRef = useRef<SVGSVGElement>(null);

    const t = translations[locale];

    // Localized tagline
    const tagline = getLocalized(profile, 'hero_tagline', locale) || (
        locale === 'id' ? 'Pengembang Full-Stack & Desainer UI/UX' : 'Full-Stack Developer & Creative Technologist'
    );
    const bigText = profile.hero_big_text || 'ZIDEV';

    useEffect(() => {
        const hero = heroRef.current;
        const bigTextEl = bigTextRef.current;
        const portraitEl = portraitRef.current;
        const leftEl = leftTextRef.current;
        const scrollEl = scrollIndicatorRef.current;
        const svgEl = svgArcsRef.current;

        if (!hero || !bigTextEl || !portraitEl) return;

        // 1. Initial GSAP Entrance Timeline
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo(
                svgEl,
                { opacity: 0, scale: 0.95 },
                { opacity: 1, scale: 1, duration: 1.4 }
            )
            .fromTo(
                bigTextEl,
                { opacity: 0, y: 35, scale: 0.96 },
                { opacity: 1, y: 0, scale: 1, duration: 1.2 },
                '-=1.0'
            )
            .fromTo(
                portraitEl,
                { opacity: 0, y: 45, scale: 0.97 },
                { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: 'power2.out' },
                '-=1.0'
            )
            .fromTo(
                leftEl,
                { opacity: 0, x: -30 },
                { opacity: 1, x: 0, duration: 0.9 },
                '-=0.8'
            )
            .fromTo(
                scrollEl,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.9 },
                '-=0.8'
            );

            // 2. Continuous idle float animation for the arrow
            const arrowEl = scrollEl?.querySelector('.arrow-bounce');
            if (arrowEl) {
                gsap.to(arrowEl, {
                    y: 7,
                    repeat: -1,
                    yoyo: true,
                    duration: 0.9,
                    ease: 'power1.inOut',
                });
            }

            // 3. ScrollTrigger Parallax effect
            gsap.to(bigTextEl, {
                y: -70,
                scrollTrigger: {
                    trigger: hero,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            gsap.to(portraitEl, {
                y: -30,
                scale: 1.02,
                scrollTrigger: {
                    trigger: hero,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1.2,
                },
            });
        }, heroRef);

        // 4. Interactive 2.5D Mouse Parallax
        const handleMouseMove = (e: MouseEvent) => {
            if (window.matchMedia('(pointer: coarse)').matches) return;

            const { clientX, clientY } = e;
            const xNorm = (clientX / window.innerWidth - 0.5) * 2;
            const yNorm = (clientY / window.innerHeight - 0.5) * 2;

            if (svgArcsRef.current) {
                gsap.to(svgArcsRef.current, {
                    x: xNorm * 18,
                    y: yNorm * 14,
                    duration: 0.8,
                    ease: 'power1.out',
                });
            }

            if (bigTextRef.current) {
                gsap.to(bigTextRef.current, {
                    x: -xNorm * 22,
                    y: -yNorm * 10,
                    duration: 0.7,
                    ease: 'power2.out',
                });
            }

            if (portraitRef.current) {
                gsap.to(portraitRef.current, {
                    x: xNorm * 15,
                    y: yNorm * 8,
                    duration: 0.5,
                    ease: 'power2.out',
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            ctx.revert();
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const scrollToContent = () => {
        const target = document.querySelector('#projects');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const avatarSrc = profile.avatar_url || '/images/user-portrait-cutout.png';

    return (
        <section
            id="hero"
            ref={heroRef}
            className="relative h-screen min-h-[680px] max-h-[1100px] w-full overflow-hidden bg-[#070e24] select-none"
            style={{
                background: 'radial-gradient(ellipse 95% 85% at 50% 42%, #0e2050 0%, #081332 55%, #040816 100%)',
            }}
        >
            {/* Background Geometric Vector Wireframe Arcs (Biru Dongker + Putih Theme) */}
            <svg
                ref={svgArcsRef}
                className="pointer-events-none absolute inset-0 h-full w-full opacity-60 z-0"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Upper Left Arc */}
                <circle
                    cx="26%"
                    cy="25%"
                    r="340"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    strokeOpacity="0.2"
                    fill="none"
                />
                {/* Secondary Outer Arc with Cyan Dash */}
                <circle
                    cx="26%"
                    cy="25%"
                    r="480"
                    stroke="#38bdf8"
                    strokeWidth="0.9"
                    strokeDasharray="5 5"
                    strokeOpacity="0.18"
                    fill="none"
                />
                {/* Right Bottom Arc */}
                <circle
                    cx="86%"
                    cy="80%"
                    r="350"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    strokeOpacity="0.2"
                    fill="none"
                />
                {/* Central Ambient Ring */}
                <circle
                    cx="50%"
                    cy="50%"
                    r="580"
                    stroke="#ffffff"
                    strokeWidth="0.8"
                    strokeOpacity="0.08"
                    fill="none"
                />
            </svg>

            {/* Left Content Label: Absolute upper-left positioning (does NOT push center stage down!) */}
            <div
                ref={leftTextRef}
                className="absolute top-24 sm:top-28 lg:top-32 left-4 sm:left-10 lg:left-16 z-30 max-w-xs pointer-events-auto"
            >
                <p className="text-sm sm:text-lg lg:text-xl font-light text-sky-200/90 tracking-tight leading-snug">
                    {t.hero.freelance}
                </p>
                <p className="text-base sm:text-xl lg:text-2xl font-black text-white tracking-tight leading-snug drop-shadow-xs mt-0.5">
                    {tagline}
                </p>
                {profile.location && (
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white/90">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                        </span>
                        <span>{profile.location}</span>
                    </div>
                )}
            </div>

            {/* Giant Typography BEHIND Portrait (Centered Vertically at ~50% from top!) */}
            <div
                ref={bigTextRef}
                className="absolute top-[48%] sm:top-[50%] -translate-y-1/2 left-0 right-0 z-10 flex items-center justify-center pointer-events-none select-none"
            >
                <h1 className="text-[20vw] sm:text-[21vw] lg:text-[21vw] font-black uppercase tracking-[-0.04em] text-white leading-none whitespace-nowrap drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] select-none">
                    {bigText}
                </h1>
            </div>

            {/* Portrait Cutout IN FRONT of Typography (Anchored to bottom, head reaches upper-mid viewport!) */}
            <div
                ref={portraitRef}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-auto flex justify-center items-end pointer-events-none drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)]"
            >
                <img
                    src={avatarSrc}
                    alt={profile.name}
                    className="w-auto h-[82vh] sm:h-[86vh] max-h-[800px] lg:max-h-[860px] object-contain object-bottom select-none pointer-events-none transition-transform"
                    loading="eager"
                    onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.includes('user-portrait-original.jpg')) {
                            target.src = '/images/user-portrait-original.jpg';
                        }
                    }}
                />
            </div>

            {/* Bottom Controls Bar (Availability Pill & Scroll Down Indicator) */}
            <div className="absolute bottom-5 sm:bottom-7 left-4 sm:left-10 right-4 sm:right-10 z-30 flex items-center justify-between pointer-events-none">
                {/* Quick Availability Pill */}
                <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-white/90 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-xs pointer-events-auto">
                    <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                    <span>
                        {getLocalized(profile, 'status_badge', locale) || t.hero.status}
                    </span>
                </div>

                {/* Right Bottom Scroll Down Indicator */}
                <div
                    ref={scrollIndicatorRef}
                    onClick={scrollToContent}
                    className="ml-auto flex flex-col items-center gap-1 cursor-pointer group text-white/80 hover:text-white transition-colors pointer-events-auto"
                    role="button"
                    tabIndex={0}
                    aria-label="Scroll down to content"
                >
                    <span className="text-xs sm:text-sm font-semibold tracking-tight group-hover:underline">
                        {t.hero.scrollDown}
                    </span>
                    <div className="arrow-bounce flex items-center justify-center p-1 rounded-full text-white">
                        <svg
                            className="w-5 h-5 stroke-[2.2]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
