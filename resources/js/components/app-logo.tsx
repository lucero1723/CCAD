export default function AppLogo() {
    return (
        <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-black text-white">
                <span className="text-xl">🤿</span>
            </div>

            <div className="grid flex-1 text-left">
                <span className="text-sm font-bold tracking-wide">
                    CCAD
                </span>
                <span className="text-xs text-muted-foreground">
                    Scuba Diving Resort
                </span>
            </div>
        </div>
    );
}
