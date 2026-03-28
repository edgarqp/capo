/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  CreditCard, 
  CheckCircle, 
  MessageCircle, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  ArrowRight,
  Star,
  MapPin,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Types ---
const WHATSAPP_NUMBER = "51999882825";
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const DEFAULT_MESSAGE = "Hola, vi su catálogo en El Capo y quiero más información";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Cusco Urban Black", price: 289, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Inca Gold Runner", price: 320, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600" },
  { id: 3, name: "Andean Peak White", price: 275, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Capo Street Red", price: 299, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=600" },
  { id: 5, name: "Machu Picchu Grey", price: 310, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600" },
  { id: 6, name: "Qosqo Classic Blue", price: 265, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600" },
];

const TESTIMONIALS = [
  { id: 1, name: "Carlos Quispe", text: "La calidad es impresionante. Se nota que es producto peruano de exportación. Muy cómodas para caminar por Cusco.", rating: 5 },
  { id: 2, name: "Renzo Mamani", text: "Atención rápida por WhatsApp. El pedido me llegó el mismo día. Las zapatillas están brutales.", rating: 5 },
  { id: 3, name: "Diego Alarcón", text: "Excelente diseño urbano. El dorado de los detalles es elegante. Recomendado 100%.", rating: 4 },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Catálogo', href: '#catalogo' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="text-3xl font-display font-bold tracking-tighter">
          EL <span className="text-gold">CAPO</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
              {link.name}
            </a>
          ))}
          <a 
            href="#catalogo" 
            className="gold-gradient text-dark px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Ver Catálogo
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-dark border-b border-gold/20 md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg uppercase font-display tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#catalogo" 
                className="gold-gradient text-dark px-6 py-3 rounded-md font-bold text-center uppercase tracking-wider"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Ver Catálogo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1920" 
          alt="Sneaker background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-gold font-display tracking-[0.3em] uppercase text-sm mb-4 block">Calidad Peruana Premium</span>
          <h1 className="text-6xl md:text-8xl font-display leading-[0.9] mb-6">
            EL ESTILO <br />
            <span className="text-gold-gradient">QUE MANDA</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl font-light leading-relaxed">
            Zapatillas diseñadas para el hombre que sabe lo que quiere. 
            Calidad superior hecha en Perú, ahora disponible en el corazón del Cusco.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#catalogo" 
              className="gold-gradient text-dark px-10 py-4 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              Ver Colección <ArrowRight size={18} />
            </a>
            <a 
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 hover:border-gold px-10 py-4 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-gold/50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent mx-auto"></div>
      </motion.div>
    </section>
  );
};

const ValueProps = () => {
  const props = [
    { icon: <CheckCircle className="text-gold" />, title: "Calidad Peruana", desc: "Materiales premium seleccionados." },
    { icon: <Truck className="text-gold" />, title: "Entrega en Cusco", desc: "Envíos rápidos a toda la ciudad." },
    { icon: <CreditCard className="text-gold" />, title: "Pago Fácil", desc: "Yape, Plin o Efectivo contra entrega." },
  ];

  return (
    <section className="py-20 bg-dark border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {props.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center">
                {React.cloneElement(p.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-display">{p.title}</h3>
              <p className="text-gray-400 font-light">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  const message = `Hola El Capo, me interesa el modelo ${product.name} de S/. ${product.price}. ¿Tienen stock?`;
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-[#111] rounded-3xl overflow-hidden card-hover border border-white/5"
    >
      <div className="relative aspect-square overflow-hidden group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-dark/80 backdrop-blur-md px-3 py-1 rounded-full border border-gold/30">
          <span className="text-gold font-bold text-sm">S/. {product.price}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-display mb-4 tracking-tight">{product.name}</h3>
        <a 
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full gold-gradient text-dark py-3 rounded-xl font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-inca-red hover:text-white transition-all"
        >
          Consultar <MessageCircle size={14} />
        </a>
      </div>
    </motion.div>
  );
};

const Catalog = () => {
  return (
    <section id="catalogo" className="py-24 bg-dark">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl mb-4">Nuestro Catálogo</h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto font-light">
          Modelos exclusivos diseñados para destacar en cualquier terreno urbano. 
          Calidad que se siente en cada paso.
        </p>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl mb-8">¿POR QUÉ EL CAPO?</h2>
          <div className="space-y-6 text-gray-300 font-light text-lg leading-relaxed">
            <p>
              En <span className="text-gold font-bold">El Capo</span>, no solo vendemos zapatillas; 
              representamos una cultura de audacia y orgullo por lo nuestro. 
              Cada par es seleccionado bajo los más altos estándares de calidad peruana.
            </p>
            <p>
              Nacimos en Cusco para ofrecer al hombre moderno un calzado que combine 
              la resistencia necesaria para nuestras calles con el estilo urbano internacional.
            </p>
            <div className="pt-6 flex items-center gap-4">
              <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center p-2">
                <div className="text-center">
                  <span className="block text-[10px] uppercase font-bold text-gold">Hecho en</span>
                  <span className="block text-xs font-display text-white">Perú</span>
                </div>
              </div>
              <div className="text-sm uppercase tracking-widest font-bold text-gold">
                Orgullo Cusqueño <br /> Calidad Garantizada
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 border border-gold/20 rounded-3xl -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800" 
            alt="Sneaker detail" 
            className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl mb-4">Lo que dicen los Capos</h2>
        <div className="w-24 h-1 bg-gold mx-auto"></div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, i) => (
          <motion.div 
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-dark p-8 rounded-3xl border border-white/5"
          >
            <div className="flex mb-4">
              {[...Array(5)].map((_, star) => (
                <Star key={star} size={16} className={star < t.rating ? "text-gold fill-gold" : "text-gray-600"} />
              ))}
            </div>
            <p className="text-gray-400 italic mb-6 font-light">"{t.text}"</p>
            <h4 className="font-display text-gold">{t.name}</h4>
            <span className="text-[10px] text-gray-600 uppercase tracking-widest">Cliente Verificado</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const HowToBuy = () => {
  const steps = [
    { num: "01", title: "Elige tu modelo", desc: "Navega por nuestro catálogo y elige el que más te guste." },
    { num: "02", title: "Escríbenos", desc: "Haz clic en el botón de WhatsApp para coordinar talla y stock." },
    { num: "03", title: "Paga fácil", desc: "Aceptamos Yape, Plin o efectivo al momento de la entrega." },
    { num: "04", title: "Recibe en Cusco", desc: "Te lo llevamos a donde estés en la ciudad imperial." },
  ];

  return (
    <section className="py-24 bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">¿CÓMO COMPRAR?</h2>
          <p className="text-gray-400 font-light">Proceso simple y seguro para tu comodidad.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="text-6xl font-display text-gold/10 group-hover:text-gold/20 transition-colors absolute -top-8 -left-4">
                {step.num}
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-display mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm font-light">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contacto" className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-display mb-6">EL <span className="text-gold">CAPO</span></h2>
            <p className="text-gray-400 font-light max-w-sm mb-8">
              La tienda de zapatillas masculinas que redefine el estilo urbano en Cusco. 
              Calidad peruana que manda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-dark transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-dark transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-gold mb-6 uppercase tracking-widest text-sm">Contacto</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold" />
                <a href={`tel:${WHATSAPP_NUMBER}`}>999 882 825</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-gold" />
                Cusco, Perú
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={16} className="text-gold" />
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">WhatsApp Directo</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-gold mb-6 uppercase tracking-widest text-sm">Pagos</h4>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#00D1FF]"></div>
                <span className="text-xs font-bold">YAPE</span>
              </div>
              <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold"></div>
                <span className="text-xs font-bold">EFECTIVO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            © 2025 EL CAPO. TODOS LOS DERECHOS RESERVADOS. <br className="md:hidden" />
            <span className="hidden md:inline mx-2">|</span> DISEÑADO CON ORGULLO PERUANO.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-dark">
      <Navbar />
      <Hero />
      <ValueProps />
      <Catalog />
      <WhyUs />
      <Testimonials />
      <HowToBuy />
      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full whatsapp-float hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>
    </div>
  );
}
