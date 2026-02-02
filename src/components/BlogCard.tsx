import BentoCard from './BentoCard';

export default function BlogCard() {
    return (
        <BentoCard className="col-span-1 row-span-1" showArrow href="#" delay={0.25}>
            <div className="h-20 sm:h-24 rounded-2xl bg-gradient-to-br from-yellow-500/30 via-red-500/30 to-blue-500/30 mb-4 flex items-center justify-center">
                <div className="text-5xl font-black text-primary/80" style={{ fontFamily: 'Arial, sans-serif' }}>
                    YT
                </div>
            </div>
            <p className="text-xs text-secondary uppercase tracking-wider mb-1">LOYIHA</p>
            <h3 className="text-lg sm:text-xl font-bold text-primary">YouTube<br />Downloader</h3>
        </BentoCard>
    );
}
