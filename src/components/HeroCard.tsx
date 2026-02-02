import BentoCard from './BentoCard';

export default function HeroCard() {
    return (
        <BentoCard className="col-span-1 sm:col-span-2 row-span-1 flex flex-col sm:flex-row items-start gap-6" delay={0}>
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl border border-white/10">
                <img src="/avatar.png" alt="Said Mo'min" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
                <p className="text-sm text-secondary uppercase tracking-wider mb-2">VEB-DIZAYNER</p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-3 leading-tight">
                    Said Mo'min.
                </h1>
                <p className="text-secondary text-sm sm:text-base leading-relaxed">
                    Veb-dizayner va no-code mutaxassisman.
                </p>
            </div>
        </BentoCard>
    );
}
