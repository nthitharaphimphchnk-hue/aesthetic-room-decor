import { products } from "@/lib/products";
import {
  ArrowRight,
  ChevronDown,
  Instagram,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setIsVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

function Anim({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const productImageMap: Record<string, string> = {
  "rug-001": "/images/product-chill-vibes.png",
  "rug-002": "/images/product-8ball-1.png",
  "rug-003": "/images/product-sneaker-1.png",
  "rug-004": "/images/product-geometric.png",
  "poster-001": "/images/product-consistency.png",
  "poster-002": "/images/product-stussy.png",
  "poster-003": "/images/product-mclaren.png",
  "poster-004": "/images/product-ace.png",
  "poster-005": "/images/product-collage.png",
  "acc-001": "/images/product-katana.png",
  "acc-002": "/images/product-chill-vibes-2.png",
  "acc-003": "/images/product-projector.png",
};

const inspoImages = [
  "/images/inspo-1.png",
  "/images/inspo-2.png",
  "/images/inspo-3.png",
  "/images/inspo-4.png",
  "/images/inspo-5.png",
  "/images/inspo-6.png",
];

const heroGridImages = [
  "/images/hero-room-1.png",
  "/images/hero-room-2.png",
  "/images/hero-room-3.png",
  "/images/hero-room-4.png",
  "/images/hero-room-5.png",
];

const allDisplayProducts = products.slice(0, 8);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const h = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((p) => (p + 1) % heroGridImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* ══════════════ NAV ══════════════ */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-transparent"}`}>
        <div className="container flex items-center justify-between py-4 md:py-5">
          <a href="/" className="text-xl md:text-2xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className={isScrolled ? "text-black" : "text-white"}>Aesthetic</span>
            <span className={`ml-1 ${isScrolled ? "text-gray-500" : "text-white/70"}`}>Room</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {[{ l: "Products", t: "products" }, { l: "Services", t: "services" }, { l: "About", t: "about" }, { l: "Contact", t: "contact" }].map((n) => (
              <button key={n.t} onClick={() => scrollTo(n.t)} className={`text-sm font-medium transition-colors hover:opacity-70 ${isScrolled ? "text-black" : "text-white"}`}>{n.l}</button>
            ))}
            <button onClick={() => scrollTo("products")} className={`text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300 ${isScrolled ? "bg-black text-white hover:bg-gray-800" : "bg-white text-black hover:bg-gray-100"}`}>Shop Now</button>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden flex flex-col gap-1.5">
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? "bg-black" : "bg-white"} ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? "bg-black" : "bg-white"} ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 transition-all ${isScrolled ? "bg-black" : "bg-white"} ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 py-4">
            {["products", "services", "about", "contact"].map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left px-6 py-3 text-sm font-medium hover:bg-gray-50 capitalize">{id}</button>
            ))}
            <div className="px-6 pt-2">
              <button onClick={() => scrollTo("products")} className="w-full bg-black text-white text-sm font-semibold py-3 rounded-lg">Shop Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Animated background images */}
        {heroGridImages.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${i === heroIdx ? "opacity-100" : "opacity-0"}`}
          >
            <img src={src} alt="" className="w-full h-full object-cover scale-105" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

        <div className="container relative z-10 py-32 md:py-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <Anim>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 mb-8">
                  <Sparkles className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-xs text-white/80 font-medium tracking-wide uppercase">Minimal & Aesthetic Decor</span>
                </div>
              </Anim>

              <Anim delay={150}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  แต่งห้องให้ดูดี
                  <br />
                  <span className="bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
                    ในงบไม่ถึง 1,000
                  </span>
                </h1>
              </Anim>

              <Anim delay={300}>
                <p className="text-base md:text-lg text-white/60 mb-10 max-w-lg leading-relaxed">
                  รวมของแต่งห้องสไตล์มินิมอล ขาว-ดำ พร้อมจัดเซ็ตให้ครบจบในที่เดียว
                </p>
              </Anim>

              <Anim delay={450}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => scrollTo("products")}
                    className="group inline-flex items-center justify-center gap-2 bg-white text-black font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl text-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Shop Now
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={() => scrollTo("gallery")}
                    className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-white/10 text-sm"
                  >
                    ดูผลงาน
                  </button>
                </div>
              </Anim>

              <Anim delay={600}>
                <div className="flex items-center gap-6 mt-12 text-white/40 text-xs">
                  <div className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> ส่งฟรีทั่วไทย</div>
                  <div className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> 4.9 คะแนน</div>
                  <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> 500+ ลูกค้า</div>
                </div>
              </Anim>
            </div>

            {/* Right: Image grid collage */}
            <Anim delay={400} className="hidden lg:block">
              <div className="relative">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-3">
                    <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[3/4]">
                      <img src="/images/inspo-2.png" alt="Room setup" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl aspect-square">
                      <img src="/images/product-8ball-2.png" alt="8 ball rug" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                  </div>
                  <div className="space-y-3 pt-8">
                    <div className="rounded-2xl overflow-hidden shadow-2xl aspect-square">
                      <img src="/images/product-chill-vibes.png" alt="Chill vibes rug" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[3/4]">
                      <img src="/images/inspo-1.png" alt="Room inspiration" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white text-black rounded-2xl p-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-white fill-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">500+ ลูกค้า</div>
                      <div className="text-[10px] text-gray-500">เชื่อใจเราแล้ว</div>
                    </div>
                  </div>
                </div>
              </div>
            </Anim>
          </div>
        </div>

        <button onClick={() => scrollTo("products")} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </button>
      </section>

      {/* ══════════════ TRUSTED BAR ══════════════ */}
      <section className="py-6 border-b border-gray-100 bg-white">
        <div className="container">
          <div className="flex items-center justify-center gap-8 md:gap-16 text-gray-400 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase">
            <span>Minimal Design</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Premium Quality</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Affordable Price</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 hidden md:block" />
            <span className="hidden md:inline">Free Shipping</span>
          </div>
        </div>
      </section>

      {/* ══════════════ PRODUCTS ══════════════ */}
      <section id="products" className="py-20 md:py-32 bg-white">
        <div className="container">
          <Anim>
            <div className="text-center mb-16">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">Our Products</p>
              <h2 className="heading-lg mb-4">สินค้าแนะนำ</h2>
              <div className="w-12 h-0.5 bg-black mx-auto mb-4" />
              <p className="text-subtext max-w-xl mx-auto">
                คัดมาแล้วทุกชิ้น เน้นสไตล์ขาวดำ มินิมอล ดูดีในราคาเข้าถึงได้
              </p>
            </div>
          </Anim>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {allDisplayProducts.map((product, i) => (
              <Anim key={product.id} delay={i * 80}>
                <div className="group relative bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:-translate-y-1 border border-gray-100">
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                    {product.isNew && <span className="bg-black text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">NEW</span>}
                    {product.originalPrice && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>

                  <div className="aspect-square bg-gray-50 overflow-hidden">
                    <img
                      src={productImageMap[product.id] || "/images/product-chill-vibes.png"}
                      alt={product.nameTh}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-0.5 line-clamp-1" style={{ fontFamily: "'Poppins', sans-serif" }}>{product.name}</h3>
                    <p className="text-[11px] text-gray-400 mb-2.5 line-clamp-1">{product.nameTh}</p>
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star key={si} className={`w-3 h-3 ${si < Math.floor(product.rating) ? "text-black fill-black" : "text-gray-200"}`} />
                      ))}
                      <span className="text-[10px] text-gray-400 ml-1">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-lg font-bold">{product.price}.-</span>
                        {product.originalPrice && <span className="text-[11px] text-gray-400 line-through ml-1.5">{product.originalPrice}.-</span>}
                      </div>
                    </div>
                    <button className="w-full bg-black text-white text-xs font-semibold py-2.5 rounded-lg transition-all duration-300 hover:bg-gray-800 active:scale-95 flex items-center justify-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5" />
                      สั่งซื้อ
                    </button>
                  </div>
                </div>
              </Anim>
            ))}
          </div>

          <Anim>
            <div className="text-center mt-12">
              <a href="/products" className="group inline-flex items-center gap-2 border-2 border-black text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:bg-black hover:text-white">
                ดูสินค้าทั้งหมด
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Anim>
        </div>
      </section>

      {/* ══════════════ SERVICES ══════════════ */}
      <section id="services" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <Anim>
            <div className="text-center mb-16">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">Our Services</p>
              <h2 className="heading-lg mb-4">เราช่วยจัดห้องให้คุณได้</h2>
              <div className="w-12 h-0.5 bg-black mx-auto mb-4" />
              <p className="text-subtext max-w-xl mx-auto">ไม่ต้องเป็นดีไซเนอร์ ก็มีห้องสวยได้</p>
            </div>
          </Anim>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: <Zap className="w-6 h-6" />, title: "งบไม่ถึง 1,000", desc: "ก็แต่งห้องให้ดูดีได้ เราคัดสินค้าราคาดี คุณภาพเยี่ยม มาให้เลือก" },
              { icon: <Sparkles className="w-6 h-6" />, title: "จัดเซ็ตให้เข้ากัน", desc: "เราช่วยจัดเซ็ตสินค้าให้เข้ากัน ไม่ต้องปวดหัวเรื่องแมตช์สี" },
              { icon: <Star className="w-6 h-6" />, title: "เหมาะกับห้องเล็ก", desc: "เหมาะสำหรับหอพัก คอนโด ห้องเช่า ห้องเล็กก็สวยได้" },
            ].map((item, i) => (
              <Anim key={i} delay={i * 120}>
                <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-1 border border-gray-100">
                  <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Anim>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ GALLERY ══════════════ */}
      <section id="gallery" className="py-20 md:py-32 bg-white">
        <div className="container">
          <Anim>
            <div className="text-center mb-16">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">Inspiration</p>
              <h2 className="heading-lg mb-4">ไอเดียแต่งห้อง</h2>
              <div className="w-12 h-0.5 bg-black mx-auto mb-4" />
              <p className="text-subtext max-w-xl mx-auto">รวมแรงบันดาลใจห้องสวยสไตล์มินิมอล ขาว-ดำ</p>
            </div>
          </Anim>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {inspoImages.map((src, i) => (
              <Anim key={i} delay={i * 80}>
                <div className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer">
                  <img src={src} alt={`Room inspiration ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              </Anim>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ ABOUT ══════════════ */}
      <section id="about" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Anim>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <img src="/images/inspo-4.png" alt="Aesthetic room setup" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-black text-white rounded-2xl p-5 shadow-2xl">
                  <div className="text-2xl md:text-3xl font-bold">500+</div>
                  <div className="text-xs text-white/60">ลูกค้าเชื่อใจ</div>
                </div>
              </div>
            </Anim>

            <Anim delay={200}>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">About Us</p>
                <h2 className="heading-lg mb-6">เกี่ยวกับเรา</h2>
                <div className="w-12 h-0.5 bg-black mb-6" />
                <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base">
                  <p><strong className="text-black">Aesthetic Room</strong> คือร้านขายของแต่งห้องสไตล์มินิมอล เราเน้นความเรียบ เท่ ดูดี ในราคาที่ทุกคนเข้าถึงได้</p>
                  <p>ไม่ต้องงบหลักหมื่น ก็มีห้องสวยได้ เราคัดสินค้าที่มีดีไซน์เฉพาะตัว โทนขาว-ดำ ที่จะทำให้ห้องคุณดูพรีเมียมขึ้นทันที</p>
                  <p>ไม่ว่าจะเป็นหอพัก คอนโด หรือห้องเล็กๆ เราช่วยจัดเซ็ตสินค้าให้เข้ากัน พร้อมส่งถึงหน้าบ้าน</p>
                </div>
                <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-gray-200">
                  {[
                    { n: "1,000+", l: "ห้องที่เราช่วยจัด" },
                    { n: "4.9", l: "คะแนนเฉลี่ย" },
                    { n: "24hr", l: "ตอบแชทเร็ว" },
                  ].map((s) => (
                    <div key={s.n}>
                      <div className="text-2xl md:text-3xl font-bold">{s.n}</div>
                      <div className="text-[11px] text-gray-400 mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Anim>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/inspo-5.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
        </div>
        <div className="container relative z-10 text-center">
          <Anim>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto" style={{ fontFamily: "'Playfair Display', serif" }}>
              อยากได้ห้องแบบใน Pinterest
              <br />
              <span className="text-white/40">แต่ไม่รู้เริ่มยังไง?</span>
            </h2>
          </Anim>
          <Anim delay={150}>
            <p className="text-base md:text-lg text-white/50 mb-10 max-w-xl mx-auto">
              เราจัดให้ครบ งบประหยัด แค่บอกสไตล์ที่ชอบ เราจัดเซ็ตให้เลย
            </p>
          </Anim>
          <Anim delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollTo("products")} className="group inline-flex items-center justify-center gap-2 bg-white text-black font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl text-sm">
                สั่งซื้อเลยตอนนี้
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a href="tel:0946584175" className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-medium px-10 py-4 rounded-full transition-all duration-300 hover:bg-white/10 text-sm">
                <Phone className="w-4 h-4" />
                โทรเลย
              </a>
            </div>
          </Anim>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section id="contact" className="py-20 md:py-32 bg-white">
        <div className="container">
          <Anim>
            <div className="text-center mb-16">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">Contact Us</p>
              <h2 className="heading-lg mb-4">ช่องทางติดต่อ</h2>
              <div className="w-12 h-0.5 bg-black mx-auto mb-4" />
              <p className="text-subtext max-w-xl mx-auto">สนใจสินค้า หรืออยากปรึกษาเรื่องแต่งห้อง ทักมาได้เลย</p>
            </div>
          </Anim>

          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10">
              {[
                { icon: <Phone className="w-6 h-6 text-black" />, title: "โทรศัพท์", value: "094-658-4175", href: "tel:0946584175" },
                { icon: <MessageCircle className="w-6 h-6 text-green-600" />, title: "LINE", value: "เพิ่มเร็วๆ นี้" },
                { icon: <Instagram className="w-6 h-6 text-pink-600" />, title: "Instagram", value: "เพิ่มเร็วๆ นี้" },
              ].map((c, i) => (
                <Anim key={i} delay={i * 100}>
                  <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                    <div className="mx-auto mb-3 w-fit">{c.icon}</div>
                    <p className="font-semibold text-sm mb-1">{c.title}</p>
                    {c.href ? (
                      <a href={c.href} className="text-sm text-gray-500 hover:text-black transition-colors">{c.value}</a>
                    ) : (
                      <p className="text-sm text-gray-400">{c.value}</p>
                    )}
                  </div>
                </Anim>
              ))}
            </div>

            <Anim delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:0946584175" className="inline-flex items-center justify-center gap-2 bg-black text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:bg-gray-800 hover:scale-105 text-sm">
                  <Phone className="w-4 h-4" /> โทรเลย
                </a>
                <button className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:bg-green-600 hover:scale-105 text-sm">
                  <MessageCircle className="w-4 h-4" /> แอดไลน์
                </button>
              </div>
            </Anim>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="bg-black text-white py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Aesthetic Room</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                ร้านขายของแต่งห้องสไตล์มินิมอล ขาว-ดำ เน้นความเรียบ เท่ ดูดี ในราคาที่ทุกคนเข้าถึงได้
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[11px] tracking-[0.2em] uppercase text-gray-500">Quick Links</h4>
              <ul className="space-y-3">
                {["products", "services", "about", "contact"].map((id) => (
                  <li key={id}><button onClick={() => scrollTo(id)} className="text-gray-500 hover:text-white transition-colors text-sm capitalize">{id}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[11px] tracking-[0.2em] uppercase text-gray-500">Contact</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li><a href="tel:0946584175" className="hover:text-white transition-colors">094-658-4175</a></li>
                <li>LINE: เพิ่มเร็วๆ นี้</li>
                <li>IG: เพิ่มเร็วๆ นี้</li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a href="#" className="text-gray-600 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-gray-600 hover:text-white transition-colors"><MessageCircle className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">© 2026 Aesthetic Room. All rights reserved.</p>
            <p className="text-gray-700 text-xs tracking-widest uppercase">Minimal • Aesthetic • Affordable</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
