import BentoCard from './BentoCard';

export default function StatsCard() {
    const stats = [
        { value: '02', label: 'YILLIK\nTAJRIBA' },
        { value: '+4', label: 'MUVAFFAQIYATLI\nLOYIHALAR' },
        { value: '+8', label: 'MAMNUN\nMIJOZLAR' },
    ];

    return (
        <BentoCard className="col-span-1 sm:col-span-2" delay={0.4}>
            <div className="grid grid-cols-3 divide-x divide-white/5 h-full">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center justify-center px-2 sm:px-4">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-2">
                            {stat.value}
                        </h2>
                        <p className="text-[10px] sm:text-xs text-secondary text-center uppercase whitespace-pre-line leading-tight">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </BentoCard>
    );
}
