import { Code2, Palette, RefreshCw, ShoppingCart } from 'lucide-react';
import BentoCard from './BentoCard';

export default function ServicesCard() {
    return (
        <BentoCard className="col-span-1 sm:col-span-2" showArrow delay={0.2}>
            <p className="text-xs text-secondary uppercase tracking-wider mb-4">XIZMATLAR</p>
            <h3 className="text-xl sm:text-2xl font-bold text-primary mb-6">Taklif etiladigan xizmatlar</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <Code2 size={24} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs text-secondary">No-code loyihalar</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <ShoppingCart size={24} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs text-secondary">Sotuv saytlari</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <Palette size={24} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs text-secondary">UX/UI yechimlar</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <RefreshCw size={24} className="text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs text-secondary">Saytni qayta dizayn</p>
                </div>
            </div>
        </BentoCard>
    );
}
