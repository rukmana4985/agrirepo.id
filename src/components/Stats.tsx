import { FileText, BarChart3, Users } from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  {
    label: 'Dokumen Terarsip',
    value: '124.5k+',
    icon: FileText,
  },
  {
    label: 'Data Komoditas',
    value: '850+',
    icon: BarChart3,
  },
  {
    label: 'Peneliti Aktif',
    value: '42.8k',
    icon: Users,
  },
];

export default function Stats() {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#fdf3da]/30 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-10 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] border border-[#c1c9be]/30"
            >
              <div className="bg-[#204e2b]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-[#204e2b]">
                <stat.icon size={32} />
              </div>
              <div className="text-4xl font-extrabold text-[#201b0c] mb-2">{stat.value}</div>
              <div className="text-xs font-bold text-[#414941] uppercase tracking-[0.2em]">{stat.label}</div>
              
              <div className="absolute bottom-0 right-0 left-0 h-16 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <path 
                    d="M0,80 Q50,20 100,70 T200,30 T300,60 T400,20" 
                    fill="none" 
                    stroke="#204e2b" 
                    strokeWidth="8"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
