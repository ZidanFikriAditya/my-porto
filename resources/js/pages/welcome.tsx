import { useState, useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { CustomCursor } from '@/components/portfolio/custom-cursor';
import { Navbar } from '@/components/portfolio/navbar';
import { HeroSection } from '@/components/portfolio/hero-section';
import { ProjectsSection } from '@/components/portfolio/projects-section';
import { ExperienceSection } from '@/components/portfolio/experience-section';
import { SkillsSection } from '@/components/portfolio/skills-section';
import { EducationSection } from '@/components/portfolio/education-section';
import { AboutSection } from '@/components/portfolio/about-section';
import { ContactSection } from '@/components/portfolio/contact-section';
import { Footer } from '@/components/portfolio/footer';
import type {
    Locale,
    ProfileSetting,
    Project,
    Experience,
    Education,
    Skill,
} from '@/types/portfolio';

interface WelcomeProps {
    profile: ProfileSetting;
    projects: Project[];
    experiences: Experience[];
    educations: Education[];
    skills: Skill[];
}

export default function Welcome({
    profile,
    projects = [],
    experiences = [],
    educations = [],
    skills = [],
}: WelcomeProps) {
    const { auth } = usePage().props as { auth?: { user?: any } };

    // Persistent locale state
    const [locale, setLocale] = useState<Locale>('en');

    useEffect(() => {
        const savedLocale = localStorage.getItem('portfolio_locale') as Locale | null;
        if (savedLocale === 'en' || savedLocale === 'id') {
            setLocale(savedLocale);
        }
    }, []);

    const handleLocaleChange = (newLocale: Locale) => {
        setLocale(newLocale);
        localStorage.setItem('portfolio_locale', newLocale);
    };

    const handleHireMe = () => {
        const contactEl = document.querySelector('#contact');
        if (contactEl) {
            contactEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <Head>
                <title>{`${profile?.brand_title || 'ZIDEV'} | ${profile?.hero_tagline_en || 'Full-Stack Developer & Website Development'}`}</title>
                <meta
                    name="description"
                    content="ZIDEV - Official portfolio of Zidan. High-performance website development with Laravel, React, Inertia, and GSAP."
                />
            </Head>

            {/* Custom Interactive GSAP Cursor Follower */}
            <CustomCursor />

            <div className="relative min-h-screen bg-[#070e24] text-white font-sans antialiased selection:bg-white selection:text-[#070e24]">
                {/* Floating Navbar */}
                <Navbar
                    profile={profile}
                    locale={locale}
                    onLocaleChange={handleLocaleChange}
                    isAuthenticated={Boolean(auth?.user)}
                    onHireMeClick={handleHireMe}
                />

                {/* Hero Section (Matching Reference Image) */}
                <HeroSection profile={profile} locale={locale} />

                {/* Projects Showcase */}
                <ProjectsSection projects={projects} locale={locale} />

                {/* Work Experience Timeline */}
                <ExperienceSection experiences={experiences} locale={locale} />

                {/* Skills & Technologies */}
                <SkillsSection skills={skills} locale={locale} />

                {/* Education & Certifications */}
                <EducationSection educations={educations} locale={locale} />

                {/* About & Stats */}
                <AboutSection profile={profile} locale={locale} />

                {/* Contact & Inquiries */}
                <ContactSection profile={profile} locale={locale} />

                {/* Footer */}
                <Footer profile={profile} locale={locale} />
            </div>
        </>
    );
}
