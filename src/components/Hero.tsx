import { ArrowRight, CheckCircle2, Sprout, TrendingUp, Zap, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, ResponsiveContainer, Cell, Tooltip } from 'recharts';

const chartData = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 45 },
  { name: 'Mar', value: 40 },
  { name: 'Apr', value: 65 },
  { name: 'May', value: 55 },
  { name: 'Jun', value: 85 },
  { name: 'Jul', value: 95 },
];

const FloatingElement = ({ children, delay = 0, x = 0, y = 0 }: any) => (
  <motion.div
    animate={{
      y: [y, y - 20, y],
      rotate: [0, 5, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
    className="absolute pointer-events-none hidden md:block"
    style={{ left: x, top: y }}
  >
    {children}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#fffcf7]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-[#baee99]/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/4 -left-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#204e2b]/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-[#fdf3da]/40 rounded-full blur-[100px]"></div>
        
        {/* Floating Icons */}
        <FloatingElement x="10%" y="20%" delay={0}>
          <Leaf className="text-[#204e2b]/10 w-12 h-12" />
        </FloatingElement>
        <FloatingElement x="85%" y="15%" delay={1}>
          <Sprout className="text-[#204e2b]/10 w-16 h-16" />
        </FloatingElement>
        <FloatingElement x="15%" y="75%" delay={2}>
          <Zap className="text-[#204e2b]/10 w-8 h-8" />
        </FloatingElement>
      </div>

      <div className="relative z-10 px-6 md:px-16 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-white px-5 py-2 mb-10 rounded-full shadow-lg shadow-black/3 border border-[#204e2b]/10"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#204e2b] animate-pulse"></span>
            <span className="text-[10px] font-black text-[#204e2b] uppercase tracking-[0.2em]">Inovasi Ketahanan Pangan 2024</span>
          </motion.div>

          <h1 className="text-5xl md:text-8xl font-black mb-10 text-[#201b0c] leading-[0.95] tracking-tighter">
            Masa Depan <br />
            <span className="text-[#204e2b] relative inline-block">
              Pertanian
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#baee99]/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
            <span className="italic font-light text-3xl md:text-6xl block mt-4 ml-2 opacity-80">Digital Indonesia</span>
          </h1>

          <p className="text-lg md:text-xl text-[#414941] max-w-xl mx-auto lg:mx-0 mb-14 leading-relaxed font-medium">
            Transformasi ekosistem agrikultur melalui data presisi, analisis komoditas real-time, dan akses pengetahuan global yang tak terbatas.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <button className="group bg-[#204e2b] text-white px-8 md:px-10 py-5 md:py-6 font-black text-base md:text-lg flex items-center justify-center gap-4 active:scale-95 transition-all rounded-2xl shadow-2xl shadow-[#204e2b]/30 hover:shadow-[#204e2b]/50 hover:-translate-y-1">
              Mulai Eksplorasi
              <div className="bg-white/20 p-1 rounded-full transition-transform group-hover:translate-x-2">
                <ArrowRight size={20} />
              </div>
            </button>
            <button className="bg-white text-[#201b0c] px-8 md:px-10 py-5 md:py-6 font-black text-base md:text-lg border border-[#c1c9be]/50 hover:bg-[#f1e8cf]/20 transition-all rounded-2xl shadow-sm hover:shadow-md">
              Lihat Demo Data
            </button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center lg:justify-start gap-8 border-t border-[#c1c9be]/30 pt-10">
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#204e2b]">50k+</div>
              <div className="text-[10px] font-bold text-[#414941] uppercase">Petani Digital</div>
            </div>
            <div className="hidden sm:block h-10 w-px bg-[#c1c9be]/50"></div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#204e2b]">34</div>
              <div className="text-[10px] font-bold text-[#414941] uppercase">Provinsi Terpantau</div>
            </div>
            <div className="hidden sm:block h-10 w-px bg-[#c1c9be]/50"></div>
            <div className="flex -space-x-4">
              {[1,2,3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[#f1e8cf] flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Dashboard Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative lg:block"
        >
          {/* Main Card */}
          <div className="bg-white/70 backdrop-blur-3xl p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-white shadow-[0_32px_64px_-16px_rgba(32,78,43,0.15)] relative z-20 overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-linear-to-br from-[#baee99]/40 to-transparent rounded-bl-[100px] -z-10"></div>
            
            <div className="flex items-center justify-between mb-8 md:mb-10">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-[#204e2b] rounded-xl md:rounded-2xl text-white shadow-xl shadow-[#204e2b]/20">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h3 className="font-black text-base md:text-xl text-[#201b0c] tracking-tight">Index Produksi</h3>
                  <p className="text-[10px] font-bold text-[#414941]/60 uppercase">Update: 15 Menit Lalu</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl md:text-2xl font-black text-[#204e2b] block">+12.4%</span>
                <span className="text-[10px] font-bold text-[#414941] uppercase tracking-widest">Pertumbuhan</span>
              </div>
            </div>

            <div className="h-48 md:h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#204e2b" stopOpacity={1} />
                      <stop offset="100%" stopColor="#386641" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    cursor={{ fill: '#f1e8cf', opacity: 0.4 }}
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                      fontWeight: 'bold'
                    }}
                  />
                  <Bar 
                    dataKey="value" 
                    radius={[12, 12, 0, 0]} 
                    barSize={window.innerWidth < 768 ? 20 : 32} 
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === chartData.length - 1 ? 'url(#barGradient)' : '#204e2b11'} 
                        className="transition-all duration-500 hover:fill-[#204e2b]"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-7 mt-6 px-2">
              {chartData.map((d) => (
                <span key={d.name} className="text-[8px] md:text-[10px] text-center text-[#414941] font-black uppercase tracking-tighter">{d.name}</span>
              ))}
            </div>
            
            <div className="mt-8 md:mt-10 p-4 md:p-6 bg-[#201b0c] rounded-2xl md:rounded-3xl flex items-center justify-between shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-1.5 md:p-2 bg-white/10 rounded-lg md:rounded-xl">
                  <CheckCircle2 size={16} className="text-[#afe2b3]" />
                </div>
                <span className="text-[10px] md:text-xs font-bold text-white uppercase tracking-widest">Terverifikasi</span>
              </div>
              <button className="text-[10px] md:text-xs font-black text-[#afe2b3] underline hover:text-white transition-colors">Detail Analisis</button>
            </div>
          </div>

          {/* Decorative Elements */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-12 -right-12 md:-top-16 md:-right-16 w-48 md:w-64 h-48 md:h-64 border-2 border-dashed border-[#204e2b]/10 rounded-full -z-10"
          ></motion.div>
          <div className="absolute -bottom-10 -left-10 w-24 md:w-32 h-24 md:h-32 bg-[#baee99] rounded-full blur-[60px] opacity-30"></div>
          
          {/* Small Floating Card */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute -right-2 md:-right-6 bottom-8 md:bottom-12 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl border border-[#c1c9be]/20 z-30 flex items-center gap-3 md:gap-4 scale-90 md:scale-100"
          >
            <div className="p-2 md:p-3 bg-[#f1e8cf] rounded-xl text-[#204e2b]">
              <Zap size={18} />
            </div>
            <div>
              <div className="text-[10px] font-bold text-[#414941]/60 uppercase">Data</div>
              <div className="text-base md:text-lg font-black text-[#201b0c]">0.8ms</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
