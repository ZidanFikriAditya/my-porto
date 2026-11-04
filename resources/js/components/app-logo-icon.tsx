import type { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/zidev-logo.png"
            alt="ZIDEV Logo"
            {...props}
            className={`object-contain ${props.className || 'size-8'}`}
        />
    );
}
