import BentoCard from './BentoCard';

export default function ProjectsCard() {
    return (
        <BentoCard className="col-span-1 row-span-1" showArrow href="#" delay={0.1}>
            <div className="h-24 sm:h-32 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 mb-4 flex items-center justify-center">
                <div className="text-4xl">🎨</div>
            </div>
            <p className="text-xs text-secondary uppercase tracking-wider mb-1">KO'RGAZMA</p>
            <h3 className="text-lg sm:text-xl font-bold text-primary">Loyihalar</h3>
        </BentoCard>
    );
}
