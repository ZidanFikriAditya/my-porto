export default function AppLogo() {
    return (
        <div className="flex items-center gap-2.5">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-white/10 p-1 border border-sidebar-border">
                <img
                    src="/images/zidev-logo.png"
                    alt="ZIDEV Logo"
                    className="max-h-full max-w-full object-contain"
                />
            </div>
            <div className="grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-extrabold text-white tracking-wider">
                    ZIDEV
                </span>
                <span className="truncate text-[10px] text-sky-400 font-semibold tracking-widest uppercase">
                    Admin Portal
                </span>
            </div>
        </div>
    );
}
