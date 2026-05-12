import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { Info, TrendingUp, AlertCircle, MapPin, BarChart2, Package, Globe } from 'lucide-react';

const data = [
  { 
    name: 'Padi', 
    value: 54.7, 
    color: '#204e2b', 
    desc: 'Produksi padi nasional terus meningkat dengan target swasembada 2030. Fokus pada intensifikasi lahan di luar Jawa.',
    details: {
      region: 'Jawa Timur & Jawa Tengah',
      growth: '+2.4% (YoY)',
      export: '0.5 Juta Ton',
      marketShare: '45%'
    }
  },
  { 
    name: 'Jagung', 
    value: 22.5, 
    color: '#386641', 
    desc: 'Jagung menjadi komoditas strategis pakan ternak. Pertumbuhan tertinggi tercatat di wilayah Nusa Tenggara.',
    details: {
      region: 'Nusa Tenggara & Lampung',
      growth: '+5.1% (YoY)',
      export: '1.2 Juta Ton',
      marketShare: '18%'
    }
  },
  { 
    name: 'Sawit', 
    value: 46.8, 
    color: '#6A994E', 
    desc: 'Produksi kelapa sawit Indonesia mendominasi pasar global. Fokus saat ini adalah pada sertifikasi keberlanjutan (ISPO).',
    details: {
      region: 'Riau & Kalimantan Tengah',
      growth: '+1.8% (YoY)',
      export: '32.1 Juta Ton',
      marketShare: '58% (Global)'
    }
  },
  { 
    name: 'Tebu', 
    value: 2.4, 
    color: '#A7C957', 
    desc: 'Revitalisasi pabrik gula nasional bertujuan mengurangi impor konsumsi masyarakat secara bertahap.',
    details: {
      region: 'Jawa Timur & Lampung',
      growth: '+0.9% (YoY)',
      export: '0.1 Juta Ton',
      marketShare: '5%'
    }
  },
  { 
    name: 'Karet', 
    value: 3.1, 
    color: '#bcbd22', 
    desc: 'Upaya peremajaan kebun karet rakyat menjadi kunci menjaga stabilitas produksi hasil hutan non-kayu.',
    details: {
      region: 'Sumatera Selatan & Jambi',
      growth: '-1.2% (YoY)',
      export: '2.8 Juta Ton',
      marketShare: '22% (Global)'
    }
  },
];

export default function Analysis() {
  const [activeItem, setActiveItem] = useState<null | typeof data[0]>(null);

  return (
    <section className="py-24 px-6 md:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#201b0c] mb-4">
            Grafik Visual <span className="text-[#204e2b] italic">Interaktif</span>
          </h2>
          <p className="text-[#414941] max-w-2xl mx-auto font-medium">
            Analisis mendalam mengenai volume hasil tani terbesar di Indonesia. Klik pada batang grafik untuk melihat rincian data lengkap.
          </p>
        </div>

        <div className="bg-[#fdf3da]/20 border border-[#c1c9be]/30 p-8 md:p-12 rounded-[3rem] shadow-sm">
          <div className="h-[400px] w-full mb-12">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={data} 
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#c1c9be" opacity={0.2} />
                <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#414941', fontSize: 12, fontWeight: 700 }}
                    dy={10}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#414941', fontSize: 10 }} />
                <Tooltip cursor={{ fill: '#204e2b', opacity: 0.05 }} content={() => null} />
                <Bar 
                    dataKey="value" 
                    radius={[20, 20, 0, 0]}
                    className="cursor-pointer"
                    barSize={60}
                    onClick={(entry) => setActiveItem(entry)}
                >
                  {data.map((entry, index) => (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={activeItem?.name === entry.name ? '#204e2b' : entry.color + '88'}
                        className="transition-all duration-500"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.div
                key={activeItem.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-[#c1c9be]/20"
              >
                <div className="flex flex-col lg:flex-row gap-10">
                  {/* Left Side: Summary */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-4 bg-[#204e2b] rounded-2xl text-white shadow-lg">
                        <TrendingUp size={32} />
                      </div>
                      <div>
                        <h4 className="text-3xl font-black text-[#201b0c] uppercase">{activeItem.name}</h4>
                        <div className="text-sm font-bold text-[#204e2b]">Komoditas Unggulan</div>
                      </div>
                    </div>
                    
                    <div className="bg-[#f1e8cf] p-6 rounded-2xl border border-[#204e2b]/10 mb-6">
                      <div className="text-xs font-bold text-[#204e2b] uppercase tracking-widest mb-1">Total Produksi</div>
                      <div className="text-4xl font-black text-[#201b0c]">{activeItem.value} <span className="text-lg">Juta Ton</span></div>
                    </div>

                    <p className="text-[#414941] font-medium leading-relaxed italic">
                      "{activeItem.desc}"
                    </p>
                  </div>

                  {/* Right Side: Details Grid */}
                  <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 bg-[#f8f9f8] rounded-2xl border border-[#c1c9be]/20 flex items-center gap-4 group hover:border-[#204e2b]/50 transition-colors">
                      <div className="p-3 bg-white rounded-xl text-[#204e2b] shadow-sm">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[#414941]/60 uppercase tracking-widest">Wilayah Utama</div>
                        <div className="text-sm font-bold text-[#201b0c]">{activeItem.details.region}</div>
                      </div>
                    </div>

                    <div className="p-6 bg-[#f8f9f8] rounded-2xl border border-[#c1c9be]/20 flex items-center gap-4 group hover:border-[#204e2b]/50 transition-colors">
                      <div className="p-3 bg-white rounded-xl text-[#204e2b] shadow-sm">
                        <BarChart2 size={24} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[#414941]/60 uppercase tracking-widest">Laju Pertumbuhan</div>
                        <div className="text-sm font-bold text-[#201b0c]">{activeItem.details.growth}</div>
                      </div>
                    </div>

                    <div className="p-6 bg-[#f8f9f8] rounded-2xl border border-[#c1c9be]/20 flex items-center gap-4 group hover:border-[#204e2b]/50 transition-colors">
                      <div className="p-3 bg-white rounded-xl text-[#204e2b] shadow-sm">
                        <Package size={24} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[#414941]/60 uppercase tracking-widest">Volume Ekspor</div>
                        <div className="text-sm font-bold text-[#201b0c]">{activeItem.details.export}</div>
                      </div>
                    </div>

                    <div className="p-6 bg-[#f8f9f8] rounded-2xl border border-[#c1c9be]/20 flex items-center gap-4 group hover:border-[#204e2b]/50 transition-colors">
                      <div className="p-3 bg-white rounded-xl text-[#204e2b] shadow-sm">
                        <Globe size={24} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[#414941]/60 uppercase tracking-widest">Pangsa Pasar</div>
                        <div className="text-sm font-bold text-[#201b0c]">{activeItem.details.marketShare}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center gap-4 text-[#414941] py-20 border-2 border-dashed border-[#c1c9be] rounded-[3rem] bg-white/50"
                >
                    <div className="w-16 h-16 bg-[#204e2b]/10 rounded-full flex items-center justify-center text-[#204e2b] animate-bounce">
                        <Info size={32} />
                    </div>
                    <div className="text-center">
                        <span className="block font-black text-lg text-[#201b0c] uppercase tracking-tighter">Analisis Belum Dipilih</span>
                        <span className="text-sm font-bold opacity-60 uppercase tracking-widest">Klik batang grafik di atas untuk melihat rincian data</span>
                    </div>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-[#baee99]/10 p-6 rounded-[2rem] border border-[#baee99]/30 flex items-start gap-4">
                <AlertCircle className="text-[#204e2b] shrink-0" />
                <p className="text-sm font-medium text-[#414941]">
                    <span className="font-bold block text-[#201b0c] mb-1">Catatan Data:</span>
                    Data di atas merupakan estimasi produksi tahun berjalan 2024 berdasarkan laporan BPS dan Kementerian Pertanian.
                </p>
            </div>
            <button className="bg-[#201b0c] text-white px-10 py-6 font-bold text-sm rounded-full active:scale-95 transition-all shadow-xl hover:bg-[#204e2b]">
                UNDUH LAPORAN LENGKAP (.PDF)
            </button>
        </div>
      </div>
    </section>
  );
}
