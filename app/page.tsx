'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Palette, 
  UtensilsCrossed, 
  Truck, 
  Users, 
  Cake, 
  Award, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  ImageOff,
  Menu,
  X
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: airy
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

const brief = {
  brand: {
    name: "Zaphnath Bakes",
    tagline: "Baked for every celebration.",
    description: "Crafting artisanal celebration cakes, exquisite wedding tiers, and gourmet small chops for the most prestigious events in Lagos.",
    industry: "food",
    region: "nigeria",
    currency: "₦"
  },
  contact: {
    whatsapp: "2349018926016",
    instagram: "@zaphnath_bakes",
    email: "",
    address: "Lagos, Nigeria"
  },
  colors: {
    primary: "#58181F",
    secondary: "#FDFCFB",
    accent: "#D4AF37"
  },
  heroImage: {
    url: "https://images.unsplash.com/photo-1719512037487-78e399b58a53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0aWVyZWQlMjB3ZWRkaW5nJTIwY2FrZXMlMjBhbmQlMjBnb3VybWV0JTIwcGFzdHJpZXMlMjBzb2Z0JTIwbGlnaHRpbmd8ZW58MXwwfHx8MTc4MDQwMzUxNXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  products: [
    { name: "Grand Tiered Wedding Cake", description: "A bespoke multi-tier masterpiece with intricate lace detailing and premium fondant.", price: "₦95,000", image_url: "https://images.unsplash.com/photo-1676734626918-b0663902259f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdGhyZWUlMjB0aWVyJTIwd2hpdGUlMjB3ZWRkaW5nJTIwY2FrZSUyMGdvbGQlMjBmb2lsfGVufDF8MHx8fDE3ODA0MDM1MTZ8MA" },
    { name: "Signature Celebration Box", description: "A curated selection of our finest pastries and moist velvet cupcakes.", price: "₦18,500", image_url: "https://images.unsplash.com/photo-1610851467358-e2a4a5804335?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWQlMjB2ZWx2ZXQlMjBjdXBjYWtlcyUyMHdpdGglMjBnb2xkJTIwZmxha2VzfGVufDF8MHx8fDE3ODA0MDM1MTd8MA" },
    { name: "Gourmet Small Chops Platter", description: "Premium spring rolls, samosas, and puff-puff for high-end corporate events.", price: "₦12,000", image_url: "https://images.unsplash.com/photo-1702827482556-481adcd68f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHwxfHxuaWdlcmlhbiUyMHNtYWxsJTIwY2hvcHMlMjBwbGF0dGVyJTIwc3ByaW5nJTIwcm9sbHMlMjBwdWZmJTIwcHVmZnxlbnwxfDB8fHwxNzgwNDAzNTE3fDA" },
    { name: "Custom Birthday Fondant", description: "Hand-sculpted celebration cakes tailored to your unique party theme.", price: "₦35,000", image_url: "https://images.unsplash.com/photo-1641293281401-9e9de3430861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4ODY1NzJ8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjB0aWVyZWQlMjB3ZWRkaW5nJTIwY2FrZXMlMjBhbmQlMjBnb3VybWV0JTIwcGFzdHJpZXMlMjBzb2Z0JTIwbGlnaHRpbmd8ZW58MXwwfHx8MTc4MDQwMzUxNXww" }
  ],
  features: [
    { title: "Bespoke Design", description: "Every cake is a unique edible sculpture designed for your specific event.", icon: Palette },
    { title: "Premium Ingredients", description: "We source the finest chocolates and creams to ensure a melt-in-mouth experience.", icon: UtensilsCrossed },
    { title: "Timely Delivery", description: "Punctual logistics to ensure your cake arrives in perfect condition for the toast.", icon: Truck }
  ],
  sections: {
    hero: { headline: "Elevating Every Celebration With Grace.", subtext: "Luxury cakes and gourmet pastries crafted for life's most precious milestones in Lagos.", cta_text: "Order Your Cake" },
    features: { title: "The Zaphnath Standard", subtitle: "Why Lagos' elite choose us for their celebrations." },
    about: { 
      title: "Baked with Purpose", 
      description: "Zaphnath Bakes began with a simple mission: to make every celebration unforgettable. From intimate birthday surprises to grand Lagos weddings, we blend traditional techniques with modern aesthetics to create flavors that linger long after the party.",
      stats: [
        { number: "2k+", label: "Community", icon: Users },
        { number: "500+", label: "Events", icon: Cake },
        { number: "100%", label: "Quality", icon: Award }
      ]
    },
    testimonials: {
      title: "Celebration Stories",
      items: [
        { name: "Oluwatobiloba Adeyemi", text: "The wedding cake was more than just a dessert; it was the center of attention. Absolutely stunning and delicious.", role: "Bride" },
        { name: "Chioma Nwosu", text: "Their small chops are easily the best in Lagos. Fresh, tasty, and the presentation is unmatched.", role: "Corporate Client" },
        { name: "Funke Balogun", text: "Zaphnath never misses. I've ordered three birthday cakes this year and each one was a masterpiece.", role: "Repeat Customer" }
      ]
    }
  }
};

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

const SafeImage = ({ src, alt, fill, width, height, className, priority }: any) => {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-primary/10 ${className}`}>
        <ImageOff size={28} className="text-primary/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill} 
      width={!fill ? (width ?? 800) : undefined} 
      height={!fill ? (height ?? 600) : undefined} 
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
};

const SectionDivider = () => (
  <div className="py-20 flex items-center gap-8 px-8 max-w-6xl mx-auto overflow-hidden">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    <span className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase whitespace-nowrap opacity-60">
      {brief.brand.tagline}
    </span>
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
  </div>
);

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [drift, setDrift] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setDrift(window.scrollY * 0.15);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sections reveal hooks
  const heroReveal = useScrollReveal(0);
  const featureReveal = useScrollReveal(0.2);
  const productReveal = useScrollReveal(0.2);
  const aboutReveal = useScrollReveal(0.2);
  const testimonialReveal = useScrollReveal(0.2);
  const contactReveal = useScrollReveal(0.2);
  const galleryReveal = useScrollReveal(0.2);

  // Form state
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <main className="relative">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-secondary/95 backdrop-blur-xl border-b border-primary/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-xl">
              <span className="text-accent font-heading text-xl font-bold">Z</span>
            </div>
            <span className={`font-heading text-2xl font-black tracking-tighter transition-colors ${scrolled ? 'text-primary' : 'text-primary'}`}>
              Zaphnath
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Creations', 'About', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="text-sm font-medium uppercase tracking-[0.15em] text-primary/70 hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-primary text-secondary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition shadow-lg"
            >
              Order Now
            </a>
          </div>

          <button onClick={() => setMobileMenu(true)} className="md:hidden text-primary">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-md" onClick={() => setMobileMenu(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary p-10 flex flex-col shadow-2xl">
          <button onClick={() => setMobileMenu(false)} className="self-end text-accent mb-12">
            <X size={32} />
          </button>
          <div className="space-y-8">
            {['Home', 'Creations', 'About', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                onClick={() => setMobileMenu(false)}
                className="block text-3xl font-heading text-secondary hover:text-accent transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto border-t border-secondary/10 pt-8">
            <p className="text-secondary/50 text-sm font-medium uppercase tracking-widest mb-4">Find Us</p>
            <p className="text-secondary text-lg mb-2">{brief.contact.address}</p>
            <p className="text-accent font-bold">{brief.contact.whatsapp}</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={heroReveal.ref}
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-secondary via-secondary to-accent/10 px-6 overflow-hidden pt-20"
      >
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 max-w-4xl max-h-[60vh] rounded-[4rem] overflow-hidden"
          style={{ transform: `translate(-50%, calc(-50% - ${drift * 0.2}px)) rotate(2deg)` }}
        >
          <SafeImage src={brief.heroImage.url} alt={brief.brand.name} fill className="object-cover" priority />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <h1 className={`font-heading text-6xl md:text-[6.5rem] font-black text-primary leading-[0.95] tracking-tight transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {brief.sections.hero.headline}
          </h1>
          <p className={`text-primary/60 mt-10 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {brief.sections.hero.subtext}
          </p>
          <div className={`flex flex-col sm:flex-row gap-6 justify-center mt-12 transition-all duration-1000 delay-500 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <a href="#contact" className="bg-primary text-secondary px-12 py-5 font-bold text-lg hover:scale-105 transition-all duration-300 rounded-full shadow-2xl">
              {brief.sections.hero.cta_text}
            </a>
            <a href="#creations" className="border border-primary/20 text-primary px-12 py-5 font-medium text-lg hover:bg-primary/5 transition-all duration-300 rounded-full">
              Explore Collections
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Features - Bento Grid */}
      <section ref={featureReveal.ref} id="features" className="py-28 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="font-heading text-5xl font-black text-primary mb-4">{brief.sections.features.title}</h2>
            <p className="text-primary/40 text-lg">{brief.sections.features.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`md:col-span-2 bg-primary p-12 rounded-[2.5rem] border border-primary flex flex-col justify-between group min-h-[320px] transition-all duration-700 ${featureReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Palette className="text-accent" size={32} />
              </div>
              <div>
                <h3 className="font-heading text-4xl font-black text-secondary">{brief.features[0].title}</h3>
                <p className="text-secondary/60 mt-4 text-lg max-w-md">{brief.features[0].description}</p>
              </div>
            </div>
            {brief.features.slice(1).map((f, i) => (
              <div 
                key={i} 
                className={`bg-white p-10 rounded-[2.5rem] border border-primary/5 shadow-sm hover:shadow-xl transition-all duration-700 flex flex-col justify-between min-h-[320px]`}
                style={{ transitionDelay: `${(i + 1) * 200}ms`, transform: featureReveal.isVisible ? 'translateY(0)' : 'translateY(40px)', opacity: featureReveal.isVisible ? 1 : 0 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center">
                  {i === 0 ? <UtensilsCrossed className="text-primary" size={28} /> : <Truck className="text-primary" size={28} />}
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary">{f.title}</h3>
                  <p className="text-primary/50 mt-2 leading-relaxed">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery - Masonry Bonus */}
      <section ref={galleryReveal.ref} className="py-28 px-6 bg-primary/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-black text-primary mb-14 text-center">Masterpieces</h2>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://images.unsplash.com/photo-1525956570400-207225f50dd6",
              "https://images.unsplash.com/photo-1629687465907-604f9f95e038",
              "https://images.unsplash.com/photo-1710587385001-ae3042ffe646",
              "https://images.unsplash.com/photo-1605563432942-0f863d9df42e",
              "https://images.unsplash.com/photo-1642274909109-0c85acc29b05"
            ].map((src, i) => (
              <div 
                key={i} 
                className={`break-inside-avoid group relative rounded-[2rem] overflow-hidden transition-all duration-700 ${galleryReveal.isVisible ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <SafeImage 
                  src={`${src}?auto=format&fit=crop&q=80&w=800`} 
                  alt={`Gallery Masterpiece ${i + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <p className="text-secondary font-mono tracking-widest uppercase text-xs">View Detail</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products - Asymmetric */}
      <section ref={productReveal.ref} id="creations" className="py-28 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <h2 className="font-heading text-5xl md:text-6xl font-black text-primary max-w-md">Our Finest Creations</h2>
            <p className="text-primary/40 max-w-xs text-left md:text-right font-medium">Lagos finest artisanal pastries for prestigious moments.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className={`md:col-span-7 group relative rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-1000 ${productReveal.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
              <div className="relative h-[550px]">
                <SafeImage src={brief.products[0].image_url} alt={brief.products[0].name} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 p-10 md:p-14">
                  <h3 className="font-heading text-4xl font-black text-secondary">{brief.products[0].name}</h3>
                  <div className="flex items-center justify-between mt-5">
                    <p className="text-secondary/70 text-lg line-clamp-2 max-w-md">{brief.products[0].description}</p>
                    <span className="text-accent font-black text-3xl ml-6 shrink-0">{brief.products[0].price}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-5 grid grid-rows-2 gap-8">
              {brief.products.slice(1, 3).map((p, i) => (
                <div 
                  key={i} 
                  className={`group relative rounded-[2.5rem] overflow-hidden shadow-xl transition-all duration-1000`}
                  style={{ transitionDelay: `${(i + 1) * 300}ms`, transform: productReveal.isVisible ? 'scale(1)' : 'scale(0.9)', opacity: productReveal.isVisible ? 1 : 0 }}
                >
                  <div className="relative h-[260px]">
                    <SafeImage src={p.image_url} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 to-transparent" />
                    <div className="absolute bottom-0 p-8">
                      <h3 className="font-heading text-2xl font-bold text-secondary">{p.name}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-accent font-black text-xl">{p.price}</span>
                        <a href="#contact" className="text-xs text-secondary/60 hover:text-accent transition-colors uppercase tracking-widest font-bold">Order Now →</a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About - Stats Reveal */}
      <section ref={aboutReveal.ref} id="about" className="py-28 px-6 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-20" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <span className="text-accent font-mono text-xs tracking-[0.5em] uppercase mb-6 block">Our Story</span>
              <h2 className="font-heading text-5xl md:text-7xl font-black text-secondary leading-tight mb-8">
                {brief.sections.about.title}
              </h2>
              <p className="text-secondary/60 text-xl leading-relaxed mb-12">
                {brief.sections.about.description}
              </p>
              <div className="grid grid-cols-3 gap-8 border-t border-secondary/10 pt-10">
                {brief.sections.about.stats.map((s, i) => (
                  <div 
                    key={i} 
                    className={`transition-all duration-1000`}
                    style={{ transitionDelay: `${i * 150}ms`, transform: aboutReveal.isVisible ? 'translateY(0)' : 'translateY(20px)', opacity: aboutReveal.isVisible ? 1 : 0 }}
                  >
                    <p className="font-heading text-4xl font-black text-accent">{s.number}</p>
                    <p className="text-secondary/40 text-[10px] uppercase tracking-widest mt-2">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className={`relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <SafeImage src="https://images.unsplash.com/photo-1719512037487-78e399b58a53" alt="Artisanal Process" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Split Split */}
      <section ref={testimonialReveal.ref} className="py-28 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className={`font-heading text-5xl font-black text-primary text-center mb-20 transition-all duration-700 ${testimonialReveal.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {brief.sections.testimonials.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {brief.sections.testimonials.items.map((t, i) => (
              <div 
                key={i} 
                className={`bg-white p-10 rounded-[2.5rem] border border-primary/5 shadow-sm hover:shadow-2xl transition-all duration-700`}
                style={{ 
                  transitionDelay: `${i * 150}ms`, 
                  transform: testimonialReveal.isVisible ? 'translateY(0)' : 'translateY(30px)', 
                  opacity: testimonialReveal.isVisible ? 1 : 0 
                }}
              >
                <div className="flex gap-1 mb-8">
                  {[1,2,3,4,5].map(n => <div key={n} className="w-1.5 h-1.5 rounded-full bg-accent" />)}
                </div>
                <p className="text-primary/70 text-lg leading-relaxed italic mb-10">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4 border-t border-primary/5 pt-8">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-accent font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm uppercase tracking-wider">{t.name}</p>
                    <p className="text-primary/30 text-xs font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - C3 Minimal Centered */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-secondary relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <p className={`text-accent font-mono text-[10px] tracking-[0.5em] uppercase mb-4 opacity-70 transition-all duration-700 ${contactReveal.isVisible ? 'opacity-70 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Reservation
          </p>
          <h2 className={`font-heading text-6xl font-black text-primary mb-6 transition-all duration-700 delay-100 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Start Your Celebration
          </h2>
          <p className={`text-primary/45 mb-16 text-xl transition-all duration-700 delay-200 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Lagos finest artisanal bakes are just a message away. Sharp delivery, nationwide.
          </p>

          <div className={`transition-all duration-1000 delay-300 ${contactReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {sent ? (
              <div className="flex flex-col items-center justify-center p-16 text-center animate-scaleIn bg-primary rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50" />
                <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-8 border border-accent/40 relative z-10">
                  <CheckCheck size={42} className="text-accent" />
                </div>
                <h3 className="font-heading text-4xl font-black text-secondary mb-4 relative z-10">Request Received</h3>
                <p className="text-secondary/60 max-w-sm text-lg relative z-10">We will review your celebration details and contact you shortly to confirm your tier.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full bg-primary/5 border-b border-primary/10 px-0 py-5 text-primary placeholder-primary/30 text-lg outline-none transition-all focus:border-accent"
                  />
                  <input
                    type="tel"
                    placeholder="WhatsApp Number"
                    value={form.phone}
                    onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-primary/5 border-b border-primary/10 px-0 py-5 text-primary placeholder-primary/30 text-lg outline-none transition-all focus:border-accent"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  className="w-full bg-primary/5 border-b border-primary/10 px-0 py-5 text-primary placeholder-primary/30 text-lg outline-none transition-all focus:border-accent"
                />
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your celebration..."
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  className="w-full bg-primary/5 border-b border-primary/10 px-0 py-5 text-primary placeholder-primary/30 text-lg outline-none resize-none transition-all focus:border-accent"
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full mt-12 bg-primary text-secondary py-6 rounded-full font-bold text-lg hover:brightness-110 transition-all flex justify-center items-center gap-4 group disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={24} />
                  ) : (
                    <>
                      Confirm Inquiry <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-lg">
                  <span className="text-primary font-heading text-xl font-bold">Z</span>
                </div>
                <span className="font-heading text-3xl font-black tracking-tighter text-secondary">
                  Zaphnath Bakes
                </span>
              </div>
              <p className="text-secondary/50 text-lg max-w-sm leading-relaxed mb-10">
                {brief.brand.description}
              </p>
              <div className="flex gap-6">
                <a href={`https://wa.me/${brief.contact.whatsapp}`} className="w-12 h-12 rounded-full border border-secondary/10 flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-all">
                  <Phone size={20} />
                </a>
                <a href={`https://instagram.com/${brief.contact.instagram.replace('@','')}`} className="w-12 h-12 rounded-full border border-secondary/10 flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-all">
                  <Instagram size={20} />
                </a>
                {brief.contact.email && (
                  <a href={`mailto:${brief.contact.email}`} className="w-12 h-12 rounded-full border border-secondary/10 flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-all">
                    <Mail size={20} />
                  </a>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'Creations', 'About', 'Contact'].map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-secondary/60 hover:text-secondary transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-8">Location</h4>
              <p className="text-secondary/60 leading-relaxed mb-4">
                {brief.contact.address}
              </p>
              <p className="text-secondary/60">
                Lagos, Nigeria
              </p>
            </div>
          </div>
          <div className="border-t border-secondary/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-secondary/30 text-sm">
              &copy; {new Date().getFullYear()} {brief.brand.name}. All Rights Reserved.
            </p>
            <p className="text-secondary/30 text-sm font-mono uppercase tracking-widest">
              Crafted in Lagos
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}