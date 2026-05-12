import { Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const categories = ['SEMUA', 'PANGAN', 'HORTIKULTURA', 'PERKEBUNAN'];

const items = [
  {
    id: 'WHT-092',
    title: 'Teknologi Rekayasa Genetika Gandum Subtropis',
    category: 'PANGAN',
    institution: 'Balai Besar Pangan',
    year: 2024,
    format: 'PDF',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApzKDMMz63oMS5I3WfDaZE08MR1-kpcFCufjfaFxXUct4q2T5O-BM0vj34UzIVM43bhJD7cMXKvsXU6YQQKMl_Pbiaac-EpVP3w-Ua7TN0Bl1QISU8sZNMBdtfojGSD5lLKP13KVGeQqVQdKTBph1BQt9fOv4IFpkrT2EckHV_ECfgRu9R75R6dsLXnxCLJdz8H4dxjIgeQcSBc4x61YHj_AiEKalcwQFjg6qJRjEE3Sf6HPgNPl9I4vNfr3Nm1lPwqYomRtIcVZ8',
  },
  {
    id: 'CCO-441',
    title: 'Manajemen Hama Terpadu Perkebunan Kakao',
    category: 'PERKEBUNAN',
    institution: 'Puslitkoka Indonesia',
    year: 2023,
    format: 'DOC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL5qPwCFdJuls-scpYJAARZWm1n8ASbL4M3LyNGwpwF0cOlDUuRGfqQb4YF8DojD1y4FNICxM_0vKqLRTFLasrrB_Gkmk2X8tWcaGE5amT5cFWALeaCAzM_PyNK9GHyvpq6dvjnQxPgEmiKpSyBBH14iCdW2sbO2c3mgNz2sMjIZ0hfJzbe0RYj36j6MtFbPgoyMjr1BrLAe_tGZ0yoZc5G6eavAbBW1ZAxMHRgxsMzFFH7NNwqzC66bvQb1iRjeQMfm7XhE68aEU',
  },
  {
    id: 'CRN-112',
    title: 'Optimasi Nutrisi Jagung Hibrida Lahan Kering',
    category: 'PANGAN',
    institution: 'IPB University',
    year: 2024,
    format: 'PDF',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpC6DGfsPSGuJXTn164mcokM3xySIh_LAvg67VjOZVmj8va4gc-PMOcTH_HLiZQZcangs-1Bz-m4lENNWIWJeJrNnOgQ6p_y8xvAyoH1rTs2yH-TJA7PjOUMKKLoOTjPdJKtlxTalMKPv0vFQwM_Rfe4giLEgGOk4uNpUZkX6IfQjnyLoKK5y-unKwtjnaKCYa8ytvh3ITOQHgYC3UgnA5qNdC51XiriTtcjiK9_fFgo53kqhqK6cDzrPKggaZa1x60g6RtikbD7Q',
  },
  {
    id: 'CFE-008',
    title: 'Standardisasi Ekspor Kopi Arabika Gayo',
    category: 'PERKEBUNAN',
    institution: 'BSIP Nasional',
    year: 2023,
    format: 'XLS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHpNRAvXejfI0lFwuLUDKS0TZvLh12PF_96Frd1ERcnBP_PNAr15Fm-XnhJwt-3eEj7ilgyx1E7vriZYPqoWG2YmKnIwKtdgpvCCzQlQhu0NSo1TOYPlxm-3TveTBkB6J65cU8N7QBp35AsNFn2ZPyFvnBEja-UWMh1y5rjIHwLX8McY34tohVJqPZxENcHykMXV0Ae_288ItVWtp6s8QrobmreCCXIBHhfCBoTuqGoEaf_t48k2QXMthatu6yK0G6BIjKSkI_qRo',
  },
];

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState('SEMUA');

  const filteredItems = activeCategory === 'SEMUA' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <section className="py-24 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl text-left">
            <h2 className="text-4xl font-extrabold text-[#201b0c] mb-4">
              Koleksi <span className="text-[#204e2b] italic">Unggulan</span>
            </h2>
            <p className="text-[#414941]">Arsip terbaru dari repositori data pertanian nasional pilihan untuk riset strategis.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 text-xs font-bold rounded-full transition-all ${
                  activeCategory === cat
                    ? 'bg-[#204e2b] text-white'
                    : 'text-[#414941] border border-[#c1c9be] hover:border-[#204e2b] hover:text-[#204e2b]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-white p-4 border border-[#c1c9be]/30 hover:shadow-xl transition-all duration-500 rounded-[2rem]"
            >
              <div className="aspect-[4/5] bg-[#fdf3da]/30 mb-6 overflow-hidden relative rounded-[1.5rem]">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" 
                  src={item.image} 
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-[#204e2b]/90 text-white px-3 py-1 text-[10px] font-bold rounded-full backdrop-blur-sm">#{item.id}</div>
                </div>
              </div>

              <div className="px-2 text-left">
                <h3 className="text-lg font-bold text-[#201b0c] group-hover:text-[#204e2b] transition-colors mb-2 line-clamp-2 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#414941] mb-4 font-medium uppercase tracking-wider">{item.institution}</p>
                
                <div className="flex items-center justify-between border-t border-[#c1c9be]/20 pt-4">
                  <span className="text-[#204e2b] font-bold text-xs uppercase">{item.year} • {item.format}</span>
                  <button className="w-10 h-10 rounded-full bg-[#fdf3da]/30 flex items-center justify-center text-[#414941] hover:bg-[#204e2b] hover:text-white transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
