/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Menu as MenuIcon, 
  X,
  Utensils,
  Star,
  Heart
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  popular?: boolean;
}

// --- Constants ---
const RESTAURANT_NAME = "Chez An";
const ADDRESS = "1600 Bd Henri Bourassa O, Montréal, QC H3M 3E2, Canada";
const PHONE = "+1 (514) 331-0502";
const HOURS = [
  { day: "Lundi", hours: "11h00 - 21h00" },
  { day: "Mardi", hours: "11h00 - 21h00" },
  { day: "Mercredi", hours: "11h00 - 21h00" },
  { day: "Jeudi", hours: "11h00 - 22h00" },
  { day: "Vendredi", hours: "11h00 - 22h00" },
  { day: "Samedi", hours: "12h00 - 22h00" },
  { day: "Dimanche", hours: "12h00 - 21h00" },
];

const MENU_ITEMS: MenuItem[] = [
  {
    category: "Entrées",
    name: "Gỏi Cuốn (Rouleaux de Printemps)",
    description: "Rouleaux de papier de riz frais avec crevettes, porc, vermicelles et herbes. Servis avec sauce aux arachides.",
    price: "7,50 $",
    popular: true
  },
  {
    category: "Entrées",
    name: "Chả Giò (Rouleaux Impériaux)",
    description: "Rouleaux frits croustillants garnis de porc haché, crevettes et légumes.",
    price: "8,00 $"
  },
  {
    category: "Phở (Soupe de nouilles)",
    name: "Phở Đặc Biệt",
    description: "La soupe de nouilles au bœuf spéciale de la maison avec bœuf saignant, flanc, tendon et tripes.",
    price: "16,50 $",
    popular: true
  },
  {
    category: "Phở (Soupe de nouilles)",
    name: "Phở Gà",
    description: "Soupe de nouilles au poulet traditionnelle avec poulet de grain effiloché dans un bouillon clair.",
    price: "15,50 $"
  },
  {
    category: "Spécialités",
    name: "Bún Bò Huế",
    description: "Soupe de nouilles épicée au bœuf et au porc à la citronnelle du centre du Vietnam.",
    price: "17,50 $",
    popular: true
  },
  {
    category: "Spécialités",
    name: "Cơm Tấm Sườn Nướng",
    description: "Riz brisé avec côtelette de porc grillée à la citronnelle, pain de viande aux œufs et couenne de porc émincée.",
    price: "18,00 $"
  },
  {
    category: "Spécialités",
    name: "Bún Chả Hà Nội",
    description: "Galettes et tranches de porc grillées servies avec vermicelles, herbes fraîches et sauce à tremper.",
    price: "19,00 $"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Galerie", href: "#gallery" },
    { name: "À Propos", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#f5f5f0]/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-serif font-bold text-[#5A5A40] tracking-tight">
          {RESTAURANT_NAME}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm uppercase tracking-widest font-medium text-[#1a1a1a] hover:text-[#5A5A40] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:+15143310502" 
            className="bg-[#5A5A40] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#4a4a35] transition-colors"
          >
            Commander
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#5A5A40]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#f5f5f0] shadow-xl py-8 px-6 md:hidden flex flex-col space-y-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-serif text-[#1a1a1a]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:+15143310502" 
              className="bg-[#5A5A40] text-white px-6 py-3 rounded-full text-center font-medium"
              onClick={() => setIsOpen(false)}
            >
              Appeler pour commander
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/vietnam-food/1920/1080?blur=2" 
          alt="Vietnamese Cuisine" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f5f0]/40 to-[#f5f5f0]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block text-sm uppercase tracking-[0.3em] text-[#5A5A40] font-semibold mb-4"
        >
          Cuisine Traditionnelle Vietnamienne
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl font-serif text-[#1a1a1a] mb-8 leading-tight"
        >
          Un Goût de <br />
          <span className="italic text-[#5A5A40]">Vietnam Authentique</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl text-[#4a4a4a] mb-10 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Découvrez les saveurs vibrantes et les riches traditions de la cuisine vietnamienne au cœur de Montréal. De notre cuisine familiale à votre table.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href="#menu" className="bg-[#5A5A40] text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-[#4a4a35] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Explorer le Menu
          </a>
          <a href="#contact" className="border border-[#5A5A40] text-[#5A5A40] px-10 py-4 rounded-full text-lg font-medium hover:bg-[#5A5A40] hover:text-white transition-all">
            Nous Trouver
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#5A5A40]"
      >
        <ChevronRight className="rotate-90" size={32} />
      </motion.div>
    </section>
  );
};

const MenuSection = () => {
  const categories = Array.from(new Set(MENU_ITEMS.map(item => item.category)));
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4">Notre Menu</h2>
          <div className="w-24 h-1 bg-[#5A5A40] mx-auto mb-8" />
          <p className="text-[#4a4a4a] max-w-2xl mx-auto italic">
            Des plats soigneusement préparés selon des recettes traditionnelles transmises de génération en génération.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                ? "bg-[#5A5A40] text-white shadow-md" 
                : "bg-[#f5f5f0] text-[#4a4a4a] hover:bg-[#e5e5df]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatePresence mode="wait">
            {MENU_ITEMS.filter(item => item.category === activeCategory).map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="flex justify-between items-start border-b border-[#f0f0f0] pb-8 group"
              >
                <div className="flex-1 pr-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-serif text-[#1a1a1a] group-hover:text-[#5A5A40] transition-colors">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="bg-[#f5f2ed] text-[#5A5A40] text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-[#5A5A40]/20">
                        Populaire
                      </span>
                    )}
                  </div>
                  <p className="text-[#666] text-sm leading-relaxed italic">
                    {item.description}
                  </p>
                </div>
                <span className="text-lg font-serif text-[#5A5A40] font-semibold">
                  {item.price}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-[#888] italic">
            * Les prix et la disponibilité sont sujets à changement. Veuillez nous informer de toute allergie.
          </p>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img 
            src="https://picsum.photos/seed/restaurant-interior/800/1000" 
            alt="Chez An Interior" 
            className="rounded-[40px] shadow-2xl w-full aspect-[4/5] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl hidden lg:block max-w-[280px]">
            <Utensils className="text-[#5A5A40] mb-4" size={32} />
            <h4 className="text-xl font-serif mb-2">Tradition Familiale</h4>
            <p className="text-sm text-[#666] leading-relaxed">
              Fondé sur les principes d'ingrédients frais et de techniques authentiques.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <span className="text-[#5A5A40] uppercase tracking-[0.3em] text-xs font-bold">Notre Histoire</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] leading-tight">
            Saveurs Traditionnelles, <br />
            <span className="italic">Cœur Montréalais</span>
          </h2>
          <p className="text-[#4a4a4a] leading-relaxed text-lg font-light">
            Chez Chez An, nous croyons que la nourriture est plus qu'une simple subsistance — c'est un pont vers la culture et la mémoire. Notre cuisine est dédiée à la préservation du goût authentique du Vietnam, des bouillons mijotés lentement de nos Phở aux herbes vibrantes de nos rouleaux frais.
          </p>
          <p className="text-[#4a4a4a] leading-relaxed text-lg font-light">
            Situé dans le quartier dynamique de Montréal, nous sommes fiers d'être un favori local où les familles et les amis se réunissent pour partager un repas qui rappelle la maison.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#5A5A40] shadow-sm">
                <Heart size={20} />
              </div>
              <div>
                <h5 className="font-bold text-[#1a1a1a]">Frais du Jour</h5>
                <p className="text-xs text-[#666]">Herbes fraîches du marché</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#5A5A40] shadow-sm">
                <Star size={20} />
              </div>
              <div>
                <h5 className="font-bold text-[#1a1a1a]">Authentique</h5>
                <p className="text-xs text-[#666]">Recettes ancestrales</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const images = [
    "https://lh3.googleusercontent.com/p/AF1QipNfuC0vwMMTCzh4Eoaytyeh1TxUJHH-5HBxXY9T=s1000",
    "https://lh3.googleusercontent.com/p/AF1QipMCpfFeZIIzwe7hfk8tctec0svBvzDe0Ey5Y1dV=s1000",
    "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoGctKUmUnDCL-x0ThlV24EoNR1vICEghjizuB_ViKrlRYjF871tDGRjOEVzwiHpGLGZ2fk9jAtEUxHLA3io4cvs2R8D17q1eV_eBaeRKDJMMzG5hnP_c6fzvrPXcyR2cmAKGdNvV91Q48=s1000"
  ];

  return (
    <section id="gallery" className="py-24 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4">Galerie</h2>
          <div className="w-24 h-1 bg-[#5A5A40] mx-auto mb-8" />
          <p className="text-[#4a4a4a] max-w-2xl mx-auto italic">
            Un aperçu de nos plats authentiques et de notre ambiance chaleureuse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative aspect-square overflow-hidden rounded-[32px] shadow-lg group"
            >
              <img
                src={src}
                alt={`Chez An Gallery ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-[#5A5A40]">
                  <Utensils size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#f5f5f0] p-10 rounded-[32px] space-y-8">
              <h3 className="text-3xl font-serif text-[#1a1a1a]">Visitez-nous</h3>
              
              <div className="flex gap-4">
                <MapPin className="text-[#5A5A40] shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Adresse</h4>
                  <p className="text-[#4a4a4a] text-sm leading-relaxed">
                    {ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-[#5A5A40] shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Téléphone</h4>
                  <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-[#4a4a4a] text-sm hover:text-[#5A5A40] transition-colors">
                    {PHONE}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-[#5A5A40] shrink-0" size={24} />
                <div>
                  <h4 className="font-bold mb-1">Heures d'ouverture</h4>
                  <div className="space-y-1">
                    {HOURS.map(h => (
                      <div key={h.day} className="flex justify-between gap-8 text-xs">
                        <span className="text-[#666]">{h.day}</span>
                        <span className="font-medium">{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-[#f0f0f0] flex items-center justify-center text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-[#f0f0f0] flex items-center justify-center text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-2 h-[500px] rounded-[32px] overflow-hidden border border-[#f0f0f0] relative group cursor-pointer">
            <a 
              href="https://www.google.com/maps/place/Restaurant+Chez+An/@45.5365395,-73.6786469,17z" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full h-full relative"
            >
              <img 
                src="https://picsum.photos/seed/montreal-map/1200/800?blur=1" 
                alt="Carte de Montréal" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl transform group-hover:scale-110 transition-transform duration-300 flex items-center gap-3">
                  <MapPin className="text-[#5A5A40]" size={24} />
                  <span className="font-serif text-lg text-[#1a1a1a]">Ouvrir dans Google Maps</span>
                </div>
              </div>
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-xs font-bold tracking-widest uppercase text-[#5A5A40]">
                Montréal, QC
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif mb-8">{RESTAURANT_NAME}</h2>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mb-12 text-sm uppercase tracking-widest text-gray-400">
          <a href="#home" className="hover:text-white transition-colors">Accueil</a>
          <a href="#menu" className="hover:text-white transition-colors">Menu</a>
          <a href="#gallery" className="hover:text-white transition-colors">Galerie</a>
          <a href="#about" className="hover:text-white transition-colors">À Propos</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {RESTAURANT_NAME}. Tous droits réservés.</p>
          <p>Conçu avec ❤️ pour la tradition vietnamienne.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f0] font-sans text-[#1a1a1a] selection:bg-[#5A5A40] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
