import { Dribbble, Twitter } from 'lucide-react';
import BentoCard from './BentoCard';

export default function ProfilesCard() {
    return (
        <BentoCard className="col-span-1 row-span-1" showArrow delay={0.3}>
            <p className="text-xs text-secondary uppercase tracking-wider mb-4">MEN BILAN BOG'LANING</p>
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-6">Profillar</h3>
            <div className="flex gap-4">
                <a
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                    <Dribbble size={20} className="text-primary" strokeWidth={1.5} />
                </a>
                <a
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                    <Twitter size={20} className="text-primary" strokeWidth={1.5} />
                </a>
            </div>
        </BentoCard>
    );
}
