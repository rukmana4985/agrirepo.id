import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const sideNews = [
  {
    tag: 'Teknologi',
    title: 'Sensor Tanah Berbasis AI Mulai Diuji Coba',
    desc: 'Inovasi baru dari tim peneliti ITB mampu mendeteksi keasaman tanah secara otomatis dengan presisi tinggi.',
    date: '12 OKT 2024',
  },
  {
    tag: 'Komoditas',
    title: 'Ekspor Durian Lokal Tembus Pasar Eropa',
    desc: 'Peningkatan standar kualitas melalui monitoring data repositori membuahkan hasil manis bagi petani lokal.',
    date: '10 OKT 2024',
  },
  {
    tag: 'Acara',
    title: 'AgriTech Summit Jakarta 2024',
    desc: 'Ribuan startup dan ahli pertanian berkumpul membahas masa depan ketahanan pangan nasional.',
    date: '08 OKT 2024',
  },
];

export default function News() {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#fff8ef]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div className="text-left">
            <h2 className="text-4xl font-extrabold text-[#201b0c] mb-4">
              Update <span className="text-[#204e2b] italic">Berita</span>
            </h2>
            <p className="text-[#414941]">Pantau perkembangan ekosistem agritech terkini dari seluruh pelosok negeri.</p>
          </div>
          <a className="text-[#204e2b] font-bold text-sm hover:underline flex items-center gap-2 group" href="#">
            LIHAT SEMUA 
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Featured News */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative overflow-hidden h-[500px] border border-[#c1c9be]/30 rounded-[3rem] shadow-xl bg-white"
          >
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiB8t7VL__KvoELFUktqmqaIVAft6grhpoSpXIvxKV3iUmbOem4scBnbxjrA5DWnJo_BfAES7Jo5889gNrdC5blHjaBP2mh00-XoCkw46ucXy1xPIgrdtreiCXo_wf32cZWMjDaUeIJlii7B9sDGysi6UEMwIuohyDAruvd4tUqyZsersZd0dsiFgrr2VEQYAIqiEu-lfTYGEqT1k0gFBHXL05Qd91Q6SPy-leUTJ23iXWVpGDlPN0kori-oKnXr7F3yocl523AR0" 
              alt="Featured News"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-12 flex flex-col justify-end text-left">
              <span className="bg-[#841d24] text-white w-fit px-4 py-1 font-bold text-[10px] mb-6 rounded-full uppercase tracking-widest">UTAMA</span>
              <h3 className="text-4xl font-extrabold text-white mb-6 leading-tight group-hover:text-[#afe2b3] transition-colors">
                Transformasi Digital: Swasembada Pangan 2030
              </h3>
              <p className="text-white/80 max-w-xl text-lg mb-8 line-clamp-2">
                Pemerintah meresmikan pusat data terpadu untuk mendukung petani milenial dalam mengoptimalkan hasil panen...
              </p>
              <div className="flex items-center gap-4 text-white/60 text-xs font-bold">
                <span>15 OKT 2024</span>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <span>ADMINISTRATOR</span>
              </div>
            </div>
          </motion.div>

          {/* Side News */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {sideNews.map((news, i) => (
              <motion.div
                key={news.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-[#c1c9be]/30 p-8 text-left group hover:shadow-xl transition-all duration-500 rounded-[2.5rem]"
              >
                <span className="text-[#204e2b] font-black text-[10px] mb-4 block uppercase tracking-widest">{news.tag}</span>
                <h3 className="text-xl font-bold text-[#201b0c] mb-3 group-hover:text-[#204e2b] transition-colors leading-tight">
                  {news.title}
                </h3>
                <p className="text-sm text-[#414941] line-clamp-2 mb-6">{news.desc}</p>
                <div className="text-[10px] font-bold text-[#414941]">{news.date}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
