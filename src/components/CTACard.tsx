import BentoCard from './BentoCard';
import { Sparkles } from 'lucide-react';

export default function CTACard() {
    return (
        <BentoCard className="col-span-1 sm:col-span-2 row-span-1 relative" showArrow href="mailto:hello@example.com" delay={0.5}>
            <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
                <Sparkles size={32} className="text-accent/40" strokeWidth={1.5} />
            </div>
            <div className="flex items-center justify-center h-full min-h-[120px]">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center">
                    <span className="text-primary">Keling, birga </span>
                    <span className="text-accent">ishlaylik.</span>
                </h2>
            </div>
        </BentoCard>
    );
}
