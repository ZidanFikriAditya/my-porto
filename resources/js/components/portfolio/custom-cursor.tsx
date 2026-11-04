import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Disable on touch devices
        if (window.matchMedia('(pointer: coarse)').matches) {
            return;
        }

        const cursor = cursorRef.current;
        const follower = followerRef.current;
        if (!cursor || !follower) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            gsap.to(cursor, {
                x: mouseX,
                y: mouseY,
                duration: 0.1,
                ease: 'power2.out',
            });

            gsap.to(follower, {
                x: mouseX,
                y: mouseY,
                duration: 0.35,
                ease: 'power3.out',
            });
        };

        const handleMouseEnterInteractable = () => {
            gsap.to(cursor, { scale: 0.5, opacity: 0.5, duration: 0.2 });
            gsap.to(follower, {
                scale: 2.2,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                borderColor: 'rgba(255, 255, 255, 0.7)',
                duration: 0.25,
            });
        };

        const handleMouseLeaveInteractable = () => {
            gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.2 });
            gsap.to(follower, {
                scale: 1,
                backgroundColor: 'transparent',
                borderColor: 'rgba(255, 255, 255, 0.35)',
                duration: 0.25,
            });
        };

        window.addEventListener('mousemove', onMouseMove);

        const attachListeners = () => {
            const interactables = document.querySelectorAll(
                'a, button, input, textarea, select, [data-cursor="pointer"]'
            );
            interactables.forEach((el) => {
                el.addEventListener('mouseenter', handleMouseEnterInteractable);
                el.addEventListener('mouseleave', handleMouseLeaveInteractable);
            });
        };

        attachListeners();
        const observer = new MutationObserver(attachListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            observer.disconnect();
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50 hidden lg:block overflow-hidden">
            <div
                ref={cursorRef}
                className="absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full bg-white transition-opacity shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            />
            <div
                ref={followerRef}
                className="absolute -top-5 -left-5 h-10 w-10 rounded-full border border-white/35 transition-transform pointer-events-none"
            />
        </div>
    );
}
