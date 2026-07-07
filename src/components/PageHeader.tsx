import { motion } from 'motion/react';

interface PageHeaderProps {
  id: string;
  title: string;
  subtitle: string;
  category?: string;
}

export default function PageHeader({ id, title, subtitle, category }: PageHeaderProps) {
  return (
    <div id={id} className="relative py-12 sm:py-16 md:py-20 border-b border-slate-200/80 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {category && (
          <motion.span
            id={`${id}-category`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block text-[10px] font-bold uppercase tracking-widest text-lime-850 bg-lime-100 px-3 py-1 rounded mb-4"
          >
            {category}
          </motion.span>
        )}
        
        <motion.h1
          id={`${id}-title`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-teal-950 tracking-tight leading-tight"
        >
          {title}
        </motion.h1>
        
        <motion.p
          id={`${id}-subtitle`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 max-w-3xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed font-serif italic"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
