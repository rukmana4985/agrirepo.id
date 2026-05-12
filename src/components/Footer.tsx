import { Share2, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full pt-24 pb-12 px-6 md:px-16 bg-white border-t border-[#c1c9be]/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-left">
        <div className="md:col-span-1">
          <div className="text-3xl font-black text-[#204e2b] mb-8 tracking-tighter">AgriRepo.id</div>
          <p className="text-[#414941] mb-10 leading-relaxed text-sm font-medium">
            Platform repositori pertanian terdepan di Indonesia, berkomitmen menyediakan akses data berkualitas tinggi untuk kedaulatan pangan.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-white border border-[#c1c9be]/30 rounded-full flex items-center justify-center text-[#414941] hover:text-[#204e2b] hover:border-[#204e2b] transition-all">
              <Share2 size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white border border-[#c1c9be]/30 rounded-full flex items-center justify-center text-[#414941] hover:text-[#204e2b] hover:border-[#204e2b] transition-all">
              <Mail size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white border border-[#c1c9be]/30 rounded-full flex items-center justify-center text-[#414941] hover:text-[#204e2b] hover:border-[#204e2b] transition-all">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-black text-[#201b0c] uppercase tracking-[0.2em] mb-10">Navigasi</h4>
          <ul className="space-y-6">
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Repository Dokumen</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Peta Distribusi</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Penghargaan</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Insight Data</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-black text-[#201b0c] uppercase tracking-[0.2em] mb-10">Legal & API</h4>
          <ul className="space-y-6">
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Terms of Service</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Data API Docs</a></li>
            <li><a className="text-sm font-semibold text-[#414941] hover:text-[#204e2b] transition-colors" href="#">Open Access Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-black text-[#201b0c] uppercase tracking-[0.2em] mb-10">Newsletter</h4>
          <p className="text-sm font-medium text-[#414941] mb-6">Dapatkan update dataset terbaru langsung di inbox Anda.</p>
          <div className="flex bg-white border border-[#c1c9be]/30 rounded-full p-1 shadow-sm focus-within:ring-2 focus-within:ring-[#204e2b]/20 transition-all">
            <input 
              className="bg-transparent text-[#201b0c] px-6 py-3 w-full border-none focus:ring-0 text-sm font-medium outline-none" 
              placeholder="Email Anda" 
              type="email" 
            />
            <button className="bg-[#204e2b] text-white px-8 py-3 font-bold rounded-full text-xs hover:bg-[#204e2b]/90 transition-all">
              KIRIM
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-[#c1c9be]/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[#414941] font-bold text-xs uppercase tracking-widest">
          © 2026 Repository Pertanian Indonesia.
        </div>
        <div className="flex gap-8 text-[10px] font-black text-[#414941]/40 uppercase tracking-widest">
          <span>Version 1.0.0</span>
          <span>Dummy Project By <a href="https://rukmana.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#414941] hover:text-[#204e2b] transition-colors">@rukmana</a></span>
        </div>
      </div>
    </footer>
  );
}
