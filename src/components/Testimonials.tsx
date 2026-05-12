import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Siti Rahayu',
    role: 'Pemenang Inovasi Tani 2024',
    quote: 'Data adalah pupuk terbaik di era digital. Dengan AgriRepo, saya bisa memprediksi masa panen dengan akurasi 95%.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8tAflCcRiQQE9oYzNCVwS-mZRh-A29fx4c1jP83X-V40eHMS0ZMt93UNCmneCkn8atSisfqnTNJkzgsOwk7qzE-dPA3P8yiG7cHPET6S_1PS9DaACq9X82pfBdMmrFx-yCxbI7jAYhJpxF90PLgf3RE1P0k9QdiPFo6qYIxK-9G2V5UJBN1_eW4Qb3ZBP2dXyxPUK-zLnFRN3Vh-nYJEQg3G-JjXtE7XwHrUhOq4eBWqsnnbaW2YaAjlS_Nm2mnoie7C8zGF47Kk',
  },
  {
    name: 'Dr. Ir. Ahmad Subarjo',
    role: 'Kepala Riset AgriTech Nasional',
    quote: 'Digitalisasi repositori bukan hanya soal penyimpanan, tapi soal warisan pengetahuan untuk masa depan bangsa.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdNMTsEnNOzytW0BprhkibdvCu1NdiFL9kk3lDiphdSiDKe7Tqu1PUX001muAKnkWmm-I-vAq166yYAHRx5nnbX2IcfaKrK19Y73LoNIVSbv9hrLh-UkHTvKibtIYArRxaR4XzgvYtFYGY6ndIDQ9VOtZ3YP5AughBawTgzMzG8OnCqmkoD2QLv0Mncx2zpG3_pl0LN-8_enjam-9qwsZRsBaoX8wWyvYSNfqWeQxHmJZVdOpDhV8i2wJr4fXqNZAdNe4AqrnTEbI',
  },
  {
    name: 'Budi Santoso',
    role: 'Ketua Koperasi Tani Makmur',
    quote: 'Platform ini memudahkan kami mengakses pasar ekspor dengan data standar kualitas yang sangat transparan.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop',
  },
  {
    name: 'Larasati Putri',
    role: 'Agrotech Developer',
    quote: 'API AgriRepo sangat stabil. Kami berhasil membangun sistem irigasi pintar berbasis data dari repositori ini.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = testimonials.length - itemsToShow;
  const next = () => setCurrentIndex((prev) => (prev + 1 > maxIndex ? 0 : prev + 1));
  const prev = () => setCurrentIndex((prev) => (prev - 1 < 0 ? maxIndex : prev - 1));

  return (
    <section className="py-24 px-6 md:px-16 bg-[#fff8ef] overflow-hidden">
      <div className="max-w-7xl mx-auto text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#201b0c] mb-6 md:mb-4 text-left">
          Tokoh <span className="text-[#204e2b] italic">Inspiratif</span>
        </h2>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="text-[#414941] max-w-2xl font-medium text-left">
            Penghargaan untuk dedikasi para pahlawan pangan masa kini yang memanfaatkan ekosistem digital AgriRepo.
          </p>
          <div className="flex gap-4">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-[#c1c9be] flex items-center justify-center hover:bg-[#204e2b] hover:text-white transition-all bg-white shadow-sm">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-[#c1c9be] flex items-center justify-center hover:bg-[#204e2b] hover:text-white transition-all bg-white shadow-sm">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-visible">
          <motion.div 
            className="flex gap-6 md:gap-8"
            animate={{ x: `-${currentIndex * (100 / itemsToShow)}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className={`min-w-full ${itemsToShow === 2 ? 'md:min-w-[calc(50%-1rem)]' : itemsToShow === 3 ? 'lg:min-w-[calc(33.333%-1.5rem)]' : ''} bg-white p-8 md:p-10 flex flex-col gap-6 items-start border border-[#c1c9be]/30 rounded-[2.5rem] md:rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500`}
              >
                <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 bg-[#204e2b] rounded-full overflow-hidden border-4 border-[#204e2b]/10 shadow-xl">
                  <img className="w-full h-full object-cover" src={t.image} alt={t.name} referrerPolicy="no-referrer" />
                </div>
                <div className="text-left w-full">
                  <Quote size={40} className="text-[#204e2b]/10 mb-2" />
                  <p className="text-sm md:text-base text-[#201b0c] italic mb-6 font-medium leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="text-lg font-black text-[#204e2b] mb-1">{t.name}</div>
                  <div className="text-[10px] font-black text-[#414941] uppercase tracking-[0.2em]">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
