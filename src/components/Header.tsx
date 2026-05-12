import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-100 flex justify-between items-center px-6 md:px-16 h-20 bg-[#fff8ef]/80 backdrop-blur-xl border-b border-[#c1c9be]/30"
    >
      <div className="text-2xl font-black text-[#204e2b] tracking-tighter">
        AgriRepo<span className="text-[#414941]">.id</span>
      </div>
      
      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-10">
        <a className="text-sm font-semibold text-[#204e2b] border-b-2 border-[#204e2b] pb-1" href="#">Repository</a>
        <a className="text-sm font-medium text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Distribution</a>
        <a className="text-sm font-medium text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Awards</a>
        <a className="text-sm font-medium text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Insights</a>
      </nav>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-[#414941] cursor-pointer hover:text-[#204e2b] transition-colors">
          <Search size={20} />
        </button>
        <button className="hidden sm:block bg-[#204e2b] text-white px-8 py-2.5 font-bold text-sm tracking-tight active:scale-95 transition-transform rounded-full">
          Sign In
        </button>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#204e2b] p-2 bg-white/50 rounded-xl"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-[#c1c9be]/30 shadow-2xl overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              <a onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#204e2b]" href="#">Repository</a>
              <a onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#414941]" href="#">Distribution</a>
              <a onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#414941]" href="#">Awards</a>
              <a onClick={() => setIsOpen(false)} className="text-lg font-bold text-[#414941]" href="#">Insights</a>
              <button className="w-full bg-[#204e2b] text-white py-4 font-black rounded-2xl shadow-xl mt-4">
                SIGN IN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
