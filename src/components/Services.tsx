import { Share2, Lock, Headphones } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'API Data Integrasi',
    desc: 'Hubungkan aplikasi Anda langsung ke basis data pertanian terbesar melalui RESTful API kami yang aman.',
    icon: Share2,
  },
  {
    title: 'Akses Terbuka',
    desc: 'Kami mendukung transparansi data. Ribuan jurnal dan laporan dapat diunduh gratis untuk tujuan pendidikan.',
    icon: Lock,
  },
  {
    title: 'Konsultasi Pakar',
    desc: 'Dapatkan bantuan langsung dari pakar agronomis melalui fitur chat interaktif untuk setiap dokumen yang Anda akses.',
    icon: Headphones,
  },
];

export default function Services() {
  return (
    <section className="py-32 px-6 md:px-16 bg-white relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#204e2b]/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-24 h-24 bg-white shadow-xl flex items-center justify-center mb-8 border border-[#c1c9be]/30 group-hover:border-[#204e2b] group-hover:bg-[#204e2b] transition-all duration-500 rounded-full group-hover:text-white text-[#204e2b]">
              <s.icon size={40} />
            </div>
            <h3 className="text-2xl font-extrabold text-[#201b0c] mb-4">{s.title}</h3>
            <p className="text-[#414941] leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
