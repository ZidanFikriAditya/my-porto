import { Head, Link } from '@inertiajs/react';
import { home } from '@/routes';

interface ErrorProps {
    status: number;
}

export default function ErrorPage({ status = 404 }: ErrorProps) {
    const errorConfigs: Record<
        number,
        {
            code: string;
            title: string;
            description: string;
            buttonText: string;
            isReload?: boolean;
        }
    > = {
        404: {
            code: '404',
            title: 'Page not found!',
            description:
                "Oops! It looks like the page you're trying to reach is not available. Please check the URL or return to the homepage.",
            buttonText: 'Go Homepage',
        },
        419: {
            code: '419',
            title: 'Page expired!',
            description:
                'Your session has timed out due to inactivity. Please refresh the page or return to the homepage to continue.',
            buttonText: 'Refresh Page',
            isReload: true,
        },
        500: {
            code: '500',
            title: 'Server error!',
            description:
                'Something went wrong on our end while processing your request. Please check back shortly or return to the homepage.',
            buttonText: 'Go Homepage',
        },
        403: {
            code: '403',
            title: 'Access restricted!',
            description:
                'You do not have permission to view this resource. Please return to the homepage or contact the administrator.',
            buttonText: 'Go Homepage',
        },
        503: {
            code: '503',
            title: 'Service unavailable!',
            description:
                'The portfolio is temporarily offline for routine updates. Please check back in a few moments.',
            buttonText: 'Try Again',
            isReload: true,
        },
    };

    const config = errorConfigs[status] || {
        code: String(status || 'Error'),
        title: 'Unexpected error!',
        description:
            'An unexpected error occurred while loading this page. Please return to the homepage or try again.',
        buttonText: 'Go Homepage',
    };

    const handleAction = () => {
        if (config.isReload) {
            window.location.reload();
        }
    };

    return (
        <>
            <Head title={`${config.code} - ${config.title}`} />

            <div className="relative min-h-screen bg-[#060d21] text-white flex flex-col justify-between items-center px-4 py-8 sm:py-12 overflow-hidden selection:bg-white selection:text-[#060d21]">
                {/* Geometric Watermark Left (Faceted architectural framing matching reference) */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-48 sm:w-80 h-[500px] pointer-events-none select-none opacity-25 -translate-x-12 sm:translate-x-0">
                    <svg
                        viewBox="0 0 240 480"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                    >
                        <polygon
                            points="0,60 80,120 40,240 0,200"
                            fill="#0e2358"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="80,120 180,180 140,300 40,240"
                            fill="#0b1a44"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="0,200 40,240 0,360"
                            fill="#081333"
                            stroke="rgba(255,255,255,0.04)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="40,240 140,300 80,420 0,360"
                            fill="#0c1e4e"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="1"
                        />
                    </svg>
                </div>

                {/* Geometric Watermark Right */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-80 h-[500px] pointer-events-none select-none opacity-25 translate-x-12 sm:translate-x-0">
                    <svg
                        viewBox="0 0 240 480"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full scale-x-[-1]"
                    >
                        <polygon
                            points="0,60 80,120 40,240 0,200"
                            fill="#0e2358"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="80,120 180,180 140,300 40,240"
                            fill="#0b1a44"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="0,200 40,240 0,360"
                            fill="#081333"
                            stroke="rgba(255,255,255,0.04)"
                            strokeWidth="1"
                        />
                        <polygon
                            points="40,240 140,300 80,420 0,360"
                            fill="#0c1e4e"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="1"
                        />
                    </svg>
                </div>

                {/* Top Spacer / Minimal Brand link */}
                <header className="w-full max-w-4xl flex items-center justify-between text-xs text-slate-500 relative z-10">
                    <Link
                        href={home()}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        ZIDEV
                    </Link>
                    <span>Website Development</span>
                </header>

                {/* Main Content (Exact match to reference image) */}
                <main className="w-full max-w-xl mx-auto text-center relative z-10 my-auto py-8">
                    {/* Small Status Code Tag */}
                    <div className="inline-block px-3 py-1 rounded-md bg-[#0a1638] border border-white/10 text-xs font-mono text-slate-300">
                        {config.code}
                    </div>

                    {/* Clean Bold Title */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mt-6 mb-3">
                        {config.title}
                    </h1>

                    {/* Subtitle Message */}
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8">
                        {config.description}
                    </p>

                    {/* Button Action */}
                    <div>
                        {config.isReload ? (
                            <button
                                type="button"
                                onClick={handleAction}
                                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#0c183d] hover:bg-[#12245c] text-white text-sm font-medium border border-white/15 transition-colors shadow-sm cursor-pointer"
                            >
                                {config.buttonText}
                            </button>
                        ) : (
                            <Link
                                href={home()}
                                className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#0c183d] hover:bg-[#12245c] text-white text-sm font-medium border border-white/15 transition-colors shadow-sm"
                            >
                                {config.buttonText}
                            </Link>
                        )}
                    </div>

                    {/* Contact Link */}
                    <p className="mt-6 text-xs text-slate-400">
                        Need help?{' '}
                        <a
                            href="/#contact"
                            className="text-slate-200 hover:text-white underline underline-offset-4 transition-colors"
                        >
                            Contact Us
                        </a>
                    </p>
                </main>

                {/* Quiet Footer */}
                <footer className="text-xs text-slate-500 text-center relative z-10">
                    &copy; {new Date().getFullYear()} ZIDEV. All rights reserved.
                </footer>
            </div>
        </>
    );
}
