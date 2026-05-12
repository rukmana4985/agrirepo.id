import { BarChart3, TrendingUp, MapPin, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useMemo, useEffect } from 'react';
import Indonesia from '@react-map/indonesia';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  CartesianGrid
} from 'recharts';

// Data produksi beras (Dummy) untuk provinsi-provinsi utama
const productionData: Record<string, number> = {
  'Jawa Timur': 9.85,
  'Jawa Tengah': 9.53,
  'Jawa Barat': 9.12,
  'Sulawesi Selatan': 5.24,
  'Sumatera Selatan': 2.78,
  'Lampung': 2.51,
  'Sumatera Utara': 2.08,
  'Aceh': 1.52,
  'Banten': 1.45,
  'Nusa Tenggara Barat': 1.38,
  'Kalimantan Selatan': 1.12,
  'Sumatera Barat': 1.05,
  'Bali': 0.88,
  'Yogyakarta': 0.72,
  'Papua': 0.54,
};

// Daftar provinsi lengkap dari library untuk sinkronisasi
const allProvinces = [
  'Aceh', 'Bali', 'Bangka Belitung', 'Bengkulu', 'Banten', 'Gorontalo', 'Jambi', 
  'Jawa Barat', 'Jawa Timur', 'Jakarta Raya', 'Jawa Tengah', 'Kalimantan Barat', 
  'Kalimantan Timur', 'Kepulauan Riau', 'Kalimantan Selatan', 'Kalimantan Tengah', 
  'Kalimantan Utara', 'Lampung', 'Maluku', 'Maluku Utara', 'Nusa Tenggara Barat', 
  'Nusa Tenggara Timur', 'Papua', 'Papua Barat', 'Riau', 'Sulawesi Utara', 
  'Sumatera Barat', 'Sulawesi Tenggara', 'Sulawesi Selatan', 'Sulawesi Barat', 
  'Sumatera Selatan', 'Sulawesi Tengah', 'Sumatera Utara', 'Yogyakarta'
];

const chartData = allProvinces
  .map(name => ({
    name,
    prod: productionData[name] || (Math.random() * 0.5 + 0.1).toFixed(2),
  }))
  .sort((a, b) => Number(b.prod) - Number(a.prod))
  .slice(0, 10); // Ambil 10 teratas untuk grafik

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#201b0c] text-white p-4 rounded-xl shadow-2xl border border-white/10">
        <p className="font-bold text-sm mb-1">{label}</p>
        <p className="text-[#afe2b3] text-lg font-black">
          {payload[0].value} Juta Ton
        </p>
      </div>
    );
  }
  return null;
};

export default function Distribution() {
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [mapSize, setMapSize] = useState(1200);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setMapSize(400);
      } else if (window.innerWidth < 1024) {
        setMapSize(800);
      } else {
        setMapSize(1200);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mengatur warna provinsi berdasarkan produksi (Heatmap style)
  const provinceColors = useMemo(() => {
    const colors: Record<string, string> = {};
    allProvinces.forEach(p => {
      const prod = Number(productionData[p] || 0);
      if (prod > 8) colors[p] = '#204e2b';
      else if (prod > 4) colors[p] = '#386641';
      else if (prod > 2) colors[p] = '#6A994E';
      else if (prod > 1) colors[p] = '#A7C957';
      else colors[p] = '#f1e8cf';
    });
    return colors;
  }, []);

  return (
    <section className="py-24 px-6 md:px-16 bg-[#f1e8cf]/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#204e2b]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#204e2b]/10 rounded-full text-[#204e2b] text-xs font-bold uppercase tracking-widest mb-6">
            <Globe size={14} />
            Data Agrikultur Nasional
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-[#201b0c] mb-6">
            Visualisasi <span className="text-[#204e2b] italic">Distribusi Nasional</span>
          </h2>
          <p className="text-[#414941] max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
            Pantau sebaran hasil tani di seluruh provinsi secara real-time. 
            Klik pada wilayah peta untuk melihat detail statistik produksi beras.
          </p>
        </motion.div>

        {/* Realistic Indonesia Map Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative mb-16 w-full flex flex-col items-center overflow-x-auto pb-10"
        >
          <div className="w-full min-w-[600px] md:min-w-0 relative group cursor-pointer transition-all duration-500 hover:scale-[1.01] flex justify-center">
            <Indonesia 
              type="select-single"
              size={mapSize}
              mapColor="#ffffff"
              strokeColor="#c1c9be"
              strokeWidth={0.5}
              hoverColor="#204e2b"
              selectColor="#204e2b"
              cityColors={provinceColors}
              onSelect={(state) => setSelectedProvince(state)}
            />
              
              {/* Overlay info label */}
              {selectedProvince && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="fixed md:absolute bottom-10 md:bottom-4 left-1/2 -translate-x-1/2 bg-[#201b0c] text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10 z-60"
                >
                  <div className="text-left">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#afe2b3]">Provinsi Terpilih</div>
                    <div className="text-base font-black">{selectedProvince}</div>
                  </div>
                  <div className="h-8 w-px bg-white/20" />
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#afe2b3]">Produksi</div>
                    <div className="text-base font-black">
                      {productionData[selectedProvince] || (Math.random() * 0.5 + 0.1).toFixed(2)}M T
                    </div>
                  </div>
                </motion.div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#204e2b] rounded-sm" />
              <span className="text-[10px] font-bold text-[#414941]">Sangat Tinggi ({'>'}8M T)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#386641] rounded-sm" />
              <span className="text-[10px] font-bold text-[#414941]">Tinggi (4-8M T)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#6A994E] rounded-sm" />
              <span className="text-[10px] font-bold text-[#414941]">Sedang (2-4M T)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#A7C957] rounded-sm" />
              <span className="text-[10px] font-bold text-[#414941]">Rendah ({'<'}2M T)</span>
            </div>
          </div>
        </motion.div>

        {/* Chart Section (Bottom) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-4xl md:rounded-[3rem] p-6 md:p-12 shadow-2xl border border-[#c1c9be]/20 relative"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#204e2b] mb-2 font-bold uppercase tracking-tighter text-xs md:text-sm">
                <TrendingUp size={16} />
                Analisis Produksi Teratas
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-[#201b0c]">Provinsi Produk Beras Tertinggi</h3>
            </div>
            <div className="bg-[#f1e8cf] px-5 py-3 rounded-2xl border border-[#204e2b]/10 w-full md:w-auto">
              <div className="text-[10px] font-bold text-[#204e2b] uppercase tracking-widest mb-1">Total Produksi Nasional</div>
              <div className="text-xl md:text-2xl font-black text-[#204e2b]">~31.2 Juta Ton</div>
            </div>
          </div>

          <div className="h-[300px] md:h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 10, left: 0, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#414941', fontWeight: 600, fontSize: 9 }}
                  interval={0}
                  angle={-45}
                  textAnchor="end"
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#414941', fontSize: 10 }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1e8cf', opacity: 0.4 }} />
                <Bar 
                  dataKey="prod" 
                  radius={[8, 8, 0, 0]} 
                  barSize={window.innerWidth < 768 ? 20 : 40}
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={selectedProvince === entry.name ? '#204e2b' : '#386641'}
                      className="transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-10 p-6 md:p-8 bg-[#201b0c] rounded-4xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex items-center gap-5 md:gap-6">
              <div className="p-3 md:p-4 bg-[#204e2b] rounded-xl md:rounded-2xl shadow-xl">
                <MapPin size={24} className="text-[#afe2b3]" />
              </div>
              <div className="text-left">
                <div className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-[#afe2b3]/60 mb-1">Status Swasembada</div>
                <div className="text-lg md:text-2xl font-black text-white leading-tight">Lumbung Padi Terjaga</div>
              </div>
            </div>
            <button className="w-full md:w-auto px-8 md:px-10 py-4 md:py-5 bg-[#afe2b3] text-[#201b0c] font-black rounded-xl md:rounded-2xl hover:bg-white transition-all shadow-xl">
              Lihat Detail Laporan
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
