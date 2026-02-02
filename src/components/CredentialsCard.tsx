import BentoCard from './BentoCard';

export default function CredentialsCard() {
    return (
        <BentoCard className="col-span-1 row-span-1" showArrow href="#" delay={0.05}>
            <div className="h-24 sm:h-32 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10 mb-4 flex items-center justify-center">
                <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100" fill="none">
                    <path d="M30 50 L45 65 L70 35" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary/60" />
                </svg>
            </div>
            <p className="text-xs text-secondary uppercase tracking-wider mb-1">MEN HAQIMDA</p>
            <h3 className="text-lg sm:text-xl font-bold text-primary">Ma'lumotlar</h3>
        </BentoCard>
    );
}
