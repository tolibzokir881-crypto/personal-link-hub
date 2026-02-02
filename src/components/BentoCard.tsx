import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { type ReactNode } from 'react';

interface BentoCardProps {
    children: ReactNode;
    className?: string;
    href?: string;
    showArrow?: boolean;
    delay?: number;
}

export default function BentoCard({ children, className = '', href, showArrow = false, delay = 0 }: BentoCardProps) {
    const cardContent = (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02, borderColor: 'rgba(0, 82, 255, 0.3)' }}
            whileTap={{ scale: 0.98 }}
            className={`relative bg-card border border-white/5 rounded-card p-6 sm:p-8 overflow-hidden group transition-all duration-300 hover:border-accent/30 ${className}`}
        >
            {children}
            {showArrow && (
                <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 opacity-40 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0">
                    <ArrowUpRight size={24} className="text-primary" />
                </div>
            )}
        </motion.div>
    );

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
                {cardContent}
            </a>
        );
    }

    return cardContent;
}
