import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-[#1a1a1a] py-10 md:py-16 px-4 md:px-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Logo */}
        <div className="flex flex-col items-center md:items-start pointer-events-none">
          <span className="text-xl sm:text-2xl tracking-[0.3em] font-semibold uppercase">
            Aurelia
          </span>
          <span className="text-[0.6rem] tracking-[0.4em] uppercase mt-1 opacity-70">
            Estates
          </span>
        </div>

        {/* Links & Socials */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-[10px] sm:text-xs uppercase tracking-widest font-sans text-gray-500">
            <Link href="#project" className="hover:text-[#a2b9ce] transition-colors">Project</Link>
            <Link href="#situation" className="hover:text-[#a2b9ce] transition-colors">Situation</Link>
            <Link href="#villas" className="hover:text-[#a2b9ce] transition-colors">Villas</Link>
            <Link href="#gallery" className="hover:text-[#a2b9ce] transition-colors">Gallery</Link>
            <Link href="#contact" className="hover:text-[#a2b9ce] transition-colors">Contact</Link>
          </div>

          <div className="flex items-center gap-6 text-gray-400">
            {/* Facebook */}
            <a href="#" className="hover:text-[#a2b9ce] transition-colors" aria-label="Facebook">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.81l.53-4H14V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="hover:text-[#a2b9ce] transition-colors" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="hover:text-[#a2b9ce] transition-colors" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-[10px] sm:text-xs text-gray-400 font-light text-center md:text-right">
          © {new Date().getFullYear()} Aurelia Estates. <br className="md:hidden" />
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
