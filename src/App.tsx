/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { 
  Truck, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  ChevronRight, 
  CheckCircle2, 
  Activity, 
  Zap,
  Menu,
  X,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Entrance
    const ctx = gsap.context(() => {
      gsap.from('.hero-content > *', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Scroll Reveals
      const sections = document.querySelectorAll('.scroll-reveal');
      sections.forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out'
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  const services = [
    {
      title: 'Amostras Biológicas',
      description: 'Transporte especializado com controle rigoroso e certificação sanitária.',
      icon: <Activity className="w-8 h-8 text-velar-yellow" />,
    },
    {
      title: 'Hemocomponentes',
      description: 'Logística de sangue e derivados com máxima segurança e agilidade.',
      icon: <Heart className="w-8 h-8 text-velar-yellow" />,
    },
    {
      title: 'Materiais Sensíveis',
      description: 'Cuidado extremo com equipamentos e insumos hospitalares de alto valor.',
      icon: <Zap className="w-8 h-8 text-velar-yellow" />,
    },
  ];

  const stats = [
    { label: 'Atendimento', value: '24h' },
    { label: 'Especialidade', value: 'Saúde' },
    { label: 'Região', value: 'Campinas' },
    { label: 'Confiança', value: '100%' },
  ];

  return (
    <div className="min-h-screen selection:bg-velar-yellow selection:text-velar-blue">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between shadow-lg border-white/40">
            <div className="flex items-center gap-2">
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjda0-W1_P6SCspjgs4PIQRjlhCyKSzVZphrkkVbsP1CSMsOYnlW6iehc7K4KvAnHayNNOxq_vfvrOSEmawHhPyYO1RgrsAIsf52xEmnCpfIps4sD5FtvD2hM52aB3KZ_DKZkIf3oAVxrG5so01gtaKjgP_nsdilqtBjvjLjt28vbq6rV6RsuKYSqsIR44/s320/logo%20fundo%20transparente%20e%20textos%20em%20azul%20e%20amarelo.png" 
                alt="VELAR Logo" 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium hover:text-velar-yellow transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/5519998152694" 
                target="_blank" 
                rel="noreferrer"
                className="bg-velar-blue text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-velar-blue/90 transition-all flex items-center gap-2"
              >
                Orçamento
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden p-2 text-velar-blue"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Floating Card */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed top-[88px] left-4 right-4 z-40 glass-dark rounded-3xl p-8 flex flex-col items-center gap-6 shadow-2xl lg:hidden"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-xl font-display text-white hover:text-velar-yellow transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/5519998152694" 
                className="w-full bg-velar-yellow text-velar-blue px-8 py-4 rounded-2xl text-center font-bold"
              >
                Falar com Consultor
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden" ref={heroRef}>
        <div className="absolute inset-0 z-0">
          <img 
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYxQ9PLKmPgaPHGcCDXrR-zGgaoUnEo0yv0t-hjE2FDII_ruAZTDsOwKaneRefaWHgpx5Usl5kmlnjACKfrcHdVgIPeSjJPepFhLy2azxECiGKpRxWMuYQTrh_nCDkJwxOpQEPdiie8rx3MTeTP2rc1mMu24U4mNwIjhz3u2cpxlA1TuH8OXy_p8VyxB4/s16000/velar%20sessao%20hero2.png" 
            alt="Logística VELAR" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-velar-blue/90 via-velar-blue/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl hero-content pt-24">
            <span className="inline-block px-4 py-1.5 rounded-full bg-velar-yellow/20 text-velar-yellow text-xs font-bold uppercase tracking-widest mb-6 border border-velar-yellow/30">
              Logística Especializada 24h
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              Transporte Crítico com <span className="text-velar-yellow">Precisão Absoluta</span>
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-xl">
              Especialistas no transporte de amostras biológicas e materiais sensíveis para clínicas e hospitais em Campinas e região. Segurança validada pela Vigilância Sanitária.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                href="https://wa.me/5519998152694" 
                animate={{ 
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    "0 10px 15px -3px rgba(250, 185, 19, 0.2)",
                    "0 10px 25px -3px rgba(250, 185, 19, 0.4)",
                    "0 10px 15px -3px rgba(250, 185, 19, 0.2)"
                  ]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="bg-velar-yellow text-velar-blue px-8 py-4 rounded-2xl font-bold text-center hover:scale-105 transition-transform shadow-lg"
              >
                Solicitar Coleta Agora
              </motion.a>
              <a 
                href="#servicos" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-center hover:bg-white/20 transition-all"
              >
                Nossas Soluções
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-12 bg-velar-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center scroll-reveal">
                <motion.p 
                  animate={{ 
                    color: ['#24224e', '#fab913', '#24224e'] 
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                  className="text-3xl sm:text-4xl font-bold mb-1"
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Soluções em Logística de Saúde</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Atuamos com foco total na integridade do material transportado, seguindo todas as normas técnicas e sanitárias.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={service.title} 
                className="p-8 rounded-3xl bg-velar-light border border-velar-yellow/40 shadow-sm transition-all group scroll-reveal"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:scale-105 transition-transform">
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3
                    }}
                  >
                    {service.icon}
                  </motion.div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 break-normal hyphens-none">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Diferenciais */}
      <section id="diferenciais" className="py-8 sm:py-12 bg-velar-blue text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-10 scroll-reveal">
            <h2 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-3">Por que escolher a VELAR?</h2>
            <p className="text-white/60 text-sm sm:text-base">Diferenciais estratégicos que garantem a continuidade da sua operação.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:auto-rows-[180px]">
            {/* Large Card */}
            <div className="md:col-span-2 md:row-span-2 bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-end relative overflow-hidden group scroll-reveal min-h-[260px] md:min-h-0">
              <div className="absolute top-6 right-6 sm:top-8 sm:right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-20 h-20 sm:w-28 sm:h-28" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-velar-yellow">Certificação Sanitária</h3>
              <p className="text-sm sm:text-base text-white/80 max-w-md">
                Documentação validada pela Vigilância Sanitária para o transporte de amostras biológicas e hemocomponentes. Segurança jurídica e operacional para sua instituição.
              </p>
            </div>

            {/* Small Card 1 */}
            <div className="bg-velar-yellow rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between scroll-reveal min-h-[140px] md:min-h-0">
              <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-velar-blue" />
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-velar-blue mb-1">Atendimento 24h</h3>
                <p className="text-velar-blue/80 text-xs sm:text-sm">Prontos para atender emergências a qualquer hora do dia ou da noite.</p>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between scroll-reveal min-h-[140px] md:min-h-0">
              <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-velar-yellow" />
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1">Foco Regional</h3>
                <p className="text-white/60 text-xs sm:text-sm">Domínio logístico total em Campinas e região metropolitana.</p>
              </div>
            </div>

            {/* Wide Card */}
            <div className="md:col-span-3 bg-gradient-to-r from-velar-yellow/20 to-transparent border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex items-center gap-4 sm:gap-8 scroll-reveal">
              <div className="hidden sm:block p-3 sm:p-4 bg-velar-yellow rounded-xl sm:rounded-2xl shrink-0">
                <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-velar-blue" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1">Frota Especializada</h3>
                <p className="text-white/70 text-xs sm:text-sm">Veículos equipados para manter a integridade térmica e física de cada remessa.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative scroll-reveal md:w-1/2 md:mx-auto lg:w-full">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnEdDUjuTt8CuqqvHUssbiNtU7cUYUsFzmh3T2daqDvCVh_GB2lH6DH86hbJxAnRaCM12rPPI1yceza4bBiUKGcQNqdmBfEL3S3DGldlS_qh6P57MSw_5h_pvsczNzSKrSBfLrP8vSF6F_hbqiYCvH8rSlu0KrdwjZ_xdF2smmaRIezgrY6eKt-Ksyp4M/s16000/sobre.png" 
                  alt="Equipe VELAR" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-xl hidden sm:block">
                <p className="text-sm font-bold text-velar-blue mb-1">Compromisso com a Vida</p>
                <p className="text-xs text-gray-500">Logística que salva vidas diariamente.</p>
              </div>
            </div>
            <div className="scroll-reveal">
              <span className="text-velar-yellow font-bold text-sm uppercase tracking-widest mb-4 block">Nossa História</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Excelência em Logística de Saúde</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                A VELAR Transportes nasceu da necessidade de um serviço logístico que compreendesse a urgência e a sensibilidade do setor de saúde. Em Campinas, nos tornamos referência por unir agilidade tecnológica com rigoroso controle sanitário.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Nossa missão é garantir que cada amostra, medicamento ou equipamento chegue ao seu destino com a mesma integridade com que saiu, permitindo que médicos e laboratórios foquem no que mais importa: o paciente.
              </p>
              <div className="space-y-4">
                {['Atendimento 24 horas por dia', 'Equipe treinada em biossegurança', 'Rastreamento em tempo real'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-velar-yellow w-5 h-5" />
                    <span className="font-medium text-velar-blue">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-12 bg-velar-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-3xl font-bold mb-4">Quem Confia em Nós</h2>
            <p className="text-gray-500">Parcerias sólidas com as principais instituições de saúde da região.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Ricardo Santos", role: "Diretor Clínico", text: "A VELAR transformou nossa logística de exames. A pontualidade e o cuidado com as amostras são impecáveis." },
              { name: "Mariana Costa", role: "Gestora Hospitalar", text: "O atendimento 24h deles é um diferencial vital para nossas operações de emergência. Recomendo fortemente." },
              { name: "Laboratório BioAnálise", role: "Parceiro Estratégico", text: "Segurança sanitária levada a sério. É a única empresa que confiamos para nossos materiais mais sensíveis." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 scroll-reveal">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-velar-yellow text-lg">★</span>)}
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-velar-blue">{testimonial.name}</p>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-velar-blue z-0" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-reveal">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
            Sua Logística de Saúde em <span className="text-velar-yellow">Boas Mãos</span>
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Não arrisque a integridade dos seus materiais. Entre em contato agora e tenha um parceiro logístico de elite.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://wa.me/5519998152694" 
              className="w-full sm:w-auto bg-velar-yellow text-velar-blue px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:scale-105 transition-transform"
            >
              <Phone size={20} />
              WhatsApp 24h
            </a>
            <a 
              href="https://www.instagram.com/velar_transp/" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-white/20 transition-all"
            >
              <Instagram size={20} />
              Siga no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjda0-W1_P6SCspjgs4PIQRjlhCyKSzVZphrkkVbsP1CSMsOYnlW6iehc7K4KvAnHayNNOxq_vfvrOSEmawHhPyYO1RgrsAIsf52xEmnCpfIps4sD5FtvD2hM52aB3KZ_DKZkIf3oAVxrG5so01gtaKjgP_nsdilqtBjvjLjt28vbq6rV6RsuKYSqsIR44/s320/logo%20fundo%20transparente%20e%20textos%20em%20azul%20e%20amarelo.png" 
              alt="VELAR Logo" 
              className="h-12 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"
              referrerPolicy="no-referrer"
            />
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500 font-medium mb-2">Campinas e Região Metropolitana</p>
              <p className="text-xs text-gray-400">Copyright 2026 - VELAR Transportes</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
