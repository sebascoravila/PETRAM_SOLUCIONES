import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Logo({ light = false }) {
  return (
    <div className={`flex flex-col ${light ? 'items-center md:items-end' : 'items-start'}`}>
      <span className="text-3xl font-black leading-none tracking-tight text-brand-green">
        PETRAM<span className="font-bold">.</span>
      </span>
      <span className={`text-[8px] font-bold tracking-[0.3em] mt-1 ${light ? 'text-stone-400' : 'text-stone-950'}`}>
        SOLUCIONES INTEGRALES
      </span>
    </div>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Servicios', href: '#services' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-stone-100/90 backdrop-blur-sm border-b border-stone-300 h-24 flex items-center shrink-0">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full flex justify-between items-center">
        <div className="flex items-center">
          <Logo />
        </div>
        
        <div className="hidden md:flex space-x-12 items-center">
          {navItems.map((item) => (
            <a 
              key={item.href}
              href={item.href} 
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 left-0 w-full bg-stone-100 border-b border-stone-300 p-8 flex flex-col space-y-6 md:hidden z-50 shadow-xl"
        >
          {navItems.map((item) => (
            <a 
              key={item.href}
              href={item.href} 
              className="text-xs uppercase tracking-widest font-bold"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center border-b border-stone-300 pt-24 overflow-hidden bg-stone-100">
      {/* Background Decor Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 border border-brand-green/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-brand-green/20 rounded-full blur-2xl flex items-center justify-center">
             <div className="w-1/2 h-[1px] bg-brand-green rotate-45 opacity-20" />
        </div>
        {/* Architectural Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05]" 
          style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
      </div>

      {/* Content Pane */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-20 z-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Green accent line top */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-px h-10 bg-brand-green" />

          <div className="flex items-center justify-center space-x-3 mb-10">
            <div className="w-2 h-2 bg-brand-green" />
            <p className="uppercase-meta !mb-0 tracking-[0.4em] text-[10px]">Soluciones Integrales en Infraestructura</p>
            <div className="w-2 h-2 bg-brand-green" />
          </div>
          
          <h1 className="text-7xl sm:text-9xl md:text-[11rem] leading-[0.75] font-light tracking-tighter italic mb-12">
            Petram<span className="text-brand-green">.</span><br/>
            <span className="not-italic font-normal">Solidez</span>
          </h1>
          
          <div className="max-w-2xl mx-auto space-y-8 flex flex-col items-center">
            <p className="text-lg md:text-xl leading-relaxed text-stone-600 font-medium font-serif max-w-xl">
              Su socio estratégico en logística de bodegaje, infraestructura técnica y soluciones arquitectónicas. Facilitamos el crecimiento de su proyecto con visión integral.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-5 py-2 border border-brand-green/30 text-[9px] uppercase tracking-widest font-bold text-stone-500 bg-stone-50/50">Construcción</span>
              <span className="px-5 py-2 border border-brand-green/30 text-[9px] uppercase tracking-widest font-bold text-stone-500 bg-stone-50/50">Logística</span>
              <span className="px-5 py-2 border border-brand-green/30 text-[9px] uppercase tracking-widest font-bold text-stone-500 bg-stone-50/50">Arquitectura</span>
              <span className="px-5 py-2 border border-brand-green/30 text-[9px] uppercase tracking-widest font-bold text-stone-500 bg-stone-50/50">Fabricación</span>
            </div>
          </div>
          
          <div className="mt-20 flex justify-center">
            <a href="#services" className="group flex items-center space-x-6 text-[11px] uppercase tracking-[0.5em] font-bold">
              <span>Explorar Soluciones</span>
              <div className="relative flex items-center">
                <div className="w-16 h-[1px] bg-stone-900 group-hover:w-24 transition-all duration-500" />
                <div className="w-2 h-2 bg-brand-green absolute -right-1 group-hover:-right-2 transition-all" />
              </div>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stats overlay (re-integrated from visual pane) */}
      <div className="absolute bottom-12 left-12 right-12 z-10 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="flex space-x-12">
          <div className="text-stone-900 text-left">
            <div className="flex items-baseline space-x-2">
              <span className="block text-[32px] font-light leading-none tracking-tighter italic">100%</span>
              <div className="w-1 h-1 bg-brand-green rounded-full" />
            </div>
            <span className="text-[8px] uppercase tracking-widest font-bold opacity-40">Compromiso en Campo</span>
          </div>
          <div className="text-stone-900 text-left">
            <div className="flex items-baseline space-x-2">
              <span className="block text-[32px] font-light leading-none tracking-tighter italic">24/7</span>
              <div className="w-1 h-1 bg-brand-green rounded-full" />
            </div>
            <span className="text-[8px] uppercase tracking-widest font-bold opacity-40">Respuesta Ágil</span>
          </div>
        </div>

        <div className="text-[9px] uppercase tracking-[0.3em] font-bold leading-tight opacity-40 text-center md:text-right">
          Guácima, Costa Rica<br/>
          MMXXIV — System.Activated
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-1/4 w-px h-full bg-stone-200 -z-10" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-stone-200 -z-10" />
    </section>
  );
}

export function Services() {
  const services = [
    { title: "Arquitectura y Diseño", desc: "Diseño conceptual, planos constructivos y análisis técnico de terrenos para asegurar la viabilidad de su obra.", id: "01" },
    { title: "Construcción y Obra", desc: "Ejecución de proyectos de infraestructura, obra gris y remodelaciones profesionales con altos estándares.", id: "02" },
    { title: "Logística de Bodegaje", desc: "Arriendo y sub-arriendo de bodegas para almacenamiento comercial e industrial con gestión inteligente.", id: "03" },
    { title: "Fabricación de Estructuras", desc: "Desarrollo y montaje de estructuras metálicas y elementos industriales para proyectos de gran escala.", id: "04" },
    { title: "Mantenimiento Integral", desc: "Preservación y mejora de activos comerciales a través de servicios preventivos y correctivos.", id: "05" },
    { title: "Alisto de Terrenos", desc: "Preparación técnica: movimiento de tierras, nivelación y trazado estratégico previo a la construcción.", id: "06" }
  ];

  return (
    <section id="services" className="bg-stone-50 py-24 sm:py-32 border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-4 gap-16">
        <div className="lg:col-span-1">
          <span className="uppercase-meta border-b border-stone-300 pb-4 block mb-8 underline underline-offset-8">01 Servicios</span>
          <h2 className="text-4xl font-light tracking-tighter italic leading-none text-stone-900">Soluciones <br />Integrales</h2>
        </div>
        <div className="lg:col-span-3 grid md:grid-cols-3 gap-y-12 gap-x-12 sm:gap-px md:bg-stone-300 md:border md:border-stone-300">
          {services.map((s) => (
            <div key={s.id} className="bg-stone-50 p-8 sm:p-12 transition-colors hover:bg-stone-100 group">
              <span className="text-[8px] font-bold text-stone-400 mb-8 block font-mono">{s.id}</span>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 group-hover:text-brand-green transition-colors">{s.title}</h3>
              <p className="text-[11px] leading-relaxed text-stone-600 font-medium">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-stone-200 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-6 text-center">
        <span className="uppercase-meta mb-8 block">02 Contacto</span>
        <h2 className="text-5xl sm:text-8xl font-light tracking-tighter mb-12 italic">Construyamos <br /> <span className="not-italic font-normal">algo permanente</span></h2>
        
        <div className="flex justify-center mt-24">
          <div className="max-w-md w-full border border-stone-300 p-12 bg-white flex flex-col justify-between aspect-square brutalist-shadow text-left">
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold mb-8">Contáctenos</h3>
              <p className="text-2xl font-light tracking-tighter mb-2">info@petramcr.com</p>
              <p className="text-2xl font-light tracking-tighter mb-8">+506 8991-1824</p>
              
              <div className="pt-8 border-t border-stone-100">
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-1 italic">Sebastian Corrales</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold">Coordinador General — Petram.</p>
              </div>
            </div>
            <div className="mt-8">
              <a 
                href="https://wa.me/50689911824?text=Me%20gustaria%20cotizar%20un%20servicio" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full block py-6 bg-stone-900 text-stone-100 text-[10px] font-bold uppercase tracking-[0.4em] text-center hover:bg-stone-800 transition-all"
              >
                Enviar Mensaje
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="h-auto md:h-48 border-t border-stone-300 grid grid-cols-1 md:grid-cols-4 bg-white text-stone-900">
      <div className="border-b md:border-b-0 md:border-r border-stone-200 p-8 flex flex-col justify-center">
        <span className="text-[9px] uppercase tracking-widest text-stone-400 block mb-3 font-bold underline underline-offset-4 tracking-widest">01 Petram.</span>
        <p className="text-[11px] font-medium leading-relaxed opacity-60">Especialistas en mantenimiento, remodelación y alisto de terrenos en Costa Rica.</p>
      </div>
      <div className="border-b md:border-b-0 md:border-r border-stone-200 p-8 flex flex-col justify-center">
        <span className="text-[9px] uppercase tracking-widest text-stone-400 block mb-3 font-bold">02 Enlaces Rápidos</span>
        <ul className="text-[11px] space-y-1 font-bold uppercase tracking-wider">
          <li><a href="#services" className="hover:opacity-50">Servicios</a></li>
          <li><a href="#contact" className="hover:opacity-50">Contacto</a></li>
        </ul>
      </div>
      <div className="border-b md:border-b-0 md:border-r border-stone-200 p-8 flex flex-col justify-center">
        <span className="text-[9px] uppercase tracking-widest text-stone-400 block mb-3 font-bold">03 Ubicación</span>
        <p className="text-[11px] leading-relaxed font-medium">
          Guácima, Alajuela<br/>
          Costa Rica
        </p>
      </div>
      <div className="p-8 flex items-end justify-center md:justify-end text-center md:text-right">
        <div>
          <Logo light />
          <div className="text-[9px] opacity-40 uppercase tracking-[0.2em] font-bold mt-4">Todos los derechos reservados &copy; {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  );
}
