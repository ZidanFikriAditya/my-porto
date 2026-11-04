import { useRef, type ReactNode, type MouseEvent } from 'react';
import gsap from 'gsap';

interface MagneticProps {
    children: ReactNode;
    strength?: number;
    className?: string;
    onClick?: () => void;
}

export function Magnetic({
    children,
    strength = 0.35,
    className = '',
    onClick,
}: MagneticProps) {
    const magneticRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = magneticRef.current;
        if (!el) return;

        const { left, top, width, height } = el.getBoundingClientRect();
        const x = (e.clientX - (left + width / 2)) * strength;
        const y = (e.clientY - (top + height / 2)) * strength;

        gsap.to(el, {
            x,
            y,
            duration: 0.3,
            ease: 'power2.out',
        });
    };

    const handleMouseLeave = () => {
        const el = magneticRef.current;
        if (!el) return;

        gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: 'elastic.out(1.1, 0.4)',
        });
    };

    return (
        <div
            ref={magneticRef}
            className={`inline-block ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            {children}
        </div>
    );
}
