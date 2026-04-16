import { useEffect, useRef, useState } from 'react'
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Menu,
  X,
  ChevronDown,
  Shield,
  Droplets,
  PaintBucket,
  Hammer,
  Home,
  CheckCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Services', href: '#services' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Avis', href: '#avis' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    icon: Droplets,
    title: 'Nettoyage & peinture toiture',
    desc: 'Démoussage, nettoyage haute pression et peinture spéciale toiture. Élimination des mousses, lichens et algues pour une toiture saine et esthétique.',
  },
  {
    icon: Shield,
    title: 'Traitement hydrofuge',
    desc: "Application d'un traitement imperméabilisant qui protège durablement votre toiture contre les infiltrations d'eau et les intempéries.",
  },
  {
    icon: Home,
    title: 'Rénovation de façade',
    desc: 'Ravalement, nettoyage et remise en état de vos façades extérieures. Un résultat impeccable qui valorise votre bien immobilier.',
  },
  {
    icon: Hammer,
    title: 'Bac acier',
    desc: 'Pose et remplacement de couverture en bac acier. Une solution durable et moderne pour protéger efficacement votre toiture.',
  },
  {
    icon: CheckCircle,
    title: 'Rénovation intérieure',
    desc: 'Pose de sols, cloisons, papier peint, peinture intérieure… Votre intérieur entièrement rénové par un artisan de confiance.',
  },
  {
    icon: PaintBucket,
    title: 'Clôture & extérieur',
    desc: 'Pose de clôtures et aménagements extérieurs. Travail soigné et rapide pour sécuriser et embellir votre propriété.',
  },
]

const AVIS = [
  {
    nom: 'Client satisfait',
    note: 5,
    date: '2024',
    texte:
      "Un immense merci à AV RENOV ! Basé à Hasnon, AV Renov est l'expert qu'il vous faut pour redonner de l'éclat à votre maison. Que ce soit pour un nettoyage de toiture ou une rénovation de façade, le travail est soigné et de qualité.",
  },
  {
    nom: 'Client satisfait',
    note: 5,
    date: '2024',
    texte:
      'Un grand merci à AV RENOV pour la pose de ma clôture, travail propre et rapide. Je recommande vivement !',
  },
  {
    nom: 'Client satisfait',
    note: 5,
    date: '2024',
    texte:
      "Devis gratuit, intervention rapide et résultat impeccable. Le petit plus : le devis est gratuit et sans engagement. N'hésitez pas à les contacter pour vos projets !",
  },
]

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white/80 hover:text-white"
        onClick={onClose}
      >
        <X size={32} />
      </button>
      <button
        className="absolute left-4 text-white/80 hover:text-white p-2"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
      >
        <ChevronLeft size={40} />
      </button>
      <img
        src={images[index]}
        alt={`Réalisation ${index + 1}`}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="absolute right-4 text-white/80 hover:text-white p-2"
        onClick={(e) => { e.stopPropagation(); onNext() }}
      >
        <ChevronRight size={40} />
      </button>
      <div className="absolute bottom-4 text-white/50 text-sm">
        {index + 1} / {images.length}
      </div>
    </div>
  )
}

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < count ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
        />
      ))}
    </div>
  )
}

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Section({ id, children, className = '' }) {
  const ref = useFadeIn()
  return (
    <section id={id} ref={ref} className={`fade-in ${className}`}>
      {children}
    </section>
  )
}

function SectionTitle({ label, title, light = false }) {
  return (
    <div className="text-center mb-12">
      <span
        className={`text-sm font-semibold tracking-widest uppercase ${light ? 'text-orange-300' : 'text-orange-600'}`}
      >
        {label}
      </span>
      <h2
        className={`mt-2 text-3xl md:text-4xl font-bold leading-tight ${light ? 'text-white' : 'text-[#1a2e4a]'}`}
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <div className="mt-4 mx-auto w-12 h-1 bg-orange-500 rounded" />
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const GALLERY_IMAGES = ['./images/1.jpg', './images/2.jpg', './images/3.jpg', './images/4.jpg']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="font-sans">
      {lightboxIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % GALLERY_IMAGES.length)}
        />
      )}
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#accueil" className="flex items-center gap-2">
            <span
              className={`text-xl font-bold tracking-tight transition-colors ${scrolled ? 'text-[#1a2e4a]' : 'text-white'}`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              AV <span className="text-orange-500">RENOV</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:0682611689"
              className="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors flex items-center gap-2"
            >
              <Phone size={14} />
              06 82 61 16 89
            </a>
          </nav>

          <button
            className={`md:hidden transition-colors ${scrolled ? 'text-[#1a2e4a]' : 'text-white'}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-700 font-medium hover:text-orange-500 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:0682611689"
              className="bg-orange-500 text-white text-center font-semibold px-4 py-2.5 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              06 82 61 16 89
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="accueil"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#1a2e4a]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#1a2e4a]/60 to-[#1a2e4a] z-[1]" />
        <img
          src="./images/1.jpg"
          alt="Toiture rénovée par AV RENOV"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            Spécialiste depuis 18 ans · Hasnon (Nord)
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Spécialiste du nettoyage toiture{' '}
            <span className="text-orange-400">depuis 18 ans</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            Basé à Hasnon, AV Renov est l'expert qu'il vous faut pour redonner de l'éclat
            à votre maison. Devis gratuit, intervention rapide, travail soigné et de qualité.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0682611689"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
            >
              <Phone size={20} />
              06 82 61 16 89
            </a>
            <a
              href="#services"
              className="border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-full text-lg transition-all flex items-center justify-center gap-2"
            >
              Nos services
              <ArrowRight size={20} />
            </a>
          </div>
        </div>

        <a
          href="#services"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce z-10"
          aria-label="Scroll"
        >
          <ChevronDown size={32} />
        </a>
      </section>

      {/* BANDEAU CHIFFRES */}
      <div className="bg-orange-500 py-8">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
          {[
            { val: '18', label: "ans d'expérience" },
            { val: '100%', label: 'devis gratuit' },
            { val: '59', label: 'département (Nord)' },
            { val: '5★', label: 'sur Google' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold">{s.val}</div>
              <div className="text-sm text-orange-100 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <Section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle label="Ce que nous faisons" title="Nos prestations" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.title}
                  className="group p-8 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
                >
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors">
                    <Icon
                      size={24}
                      className="text-orange-500 group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#1a2e4a] mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      {/* À PROPOS */}
      <Section id="apropos" className="py-24 px-6 bg-[#f8f6f2]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <img
              src="./images/2.jpg"
              alt="Artisan AV RENOV au travail"
              className="w-full h-80 md:h-[480px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-5 -right-5 bg-orange-500 text-white rounded-2xl px-6 py-4 shadow-lg hidden md:block">
              <div className="text-3xl font-bold">18</div>
              <div className="text-sm text-orange-100">ans d'expertise</div>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-orange-600">
              Qui sommes-nous
            </span>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-[#1a2e4a] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Artisan local,
              <br />
              engagement total
            </h2>
            <div className="w-12 h-1 bg-orange-500 rounded mb-8" />
            <p className="text-gray-600 leading-relaxed mb-5">
              Basé à Hasnon, AV Renov est l'expert qu'il vous faut pour redonner de l'éclat
              à votre maison. Que ce soit pour un nettoyage de toiture, une rénovation de façade
              ou la pose d'une clôture, le travail est toujours soigné et de qualité.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Avec 18 ans d'expérience dans le bâtiment, AV RENOV intervient chez les particuliers
              comme les professionnels dans tout le Nord. Sérieux, ponctualité et respect de votre
              budget sont les engagements de chaque chantier.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Devis gratuit et sans engagement',
                'Artisan qualifié, travail soigné',
                'Intervention dans tout le Nord (59)',
                'Particuliers & professionnels',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle size={18} className="text-orange-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="tel:0682611689"
              className="inline-flex items-center gap-2 bg-[#1a2e4a] hover:bg-[#243d5e] text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <Phone size={16} />
              Demander un devis
            </a>
          </div>
        </div>
      </Section>

      {/* GALERIE */}
      <Section id="realisations" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionTitle label="Notre travail" title="Quelques réalisations" />
          <div className="grid grid-cols-2 gap-4">
            {GALLERY_IMAGES.map((src, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100 cursor-pointer"
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={src}
                  alt={`Réalisation ${i + 1} – AV RENOV`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#1a2e4a]/0 group-hover:bg-[#1a2e4a]/50 transition-all duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-sm font-medium bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    Voir en grand
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* AVIS CLIENTS */}
      <Section id="avis" className="py-24 px-6 bg-[#1a2e4a]">
        <div className="max-w-5xl mx-auto">
          <SectionTitle label="Ils nous font confiance" title="Avis de nos clients" light />
          <div className="grid md:grid-cols-3 gap-6">
            {AVIS.map((a) => (
              <div key={a.nom} className="bg-white/5 border border-white/10 rounded-2xl p-7">
                <Stars count={a.note} />
                <p className="mt-4 text-gray-300 text-sm leading-relaxed italic">
                  "{a.texte}"
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold text-sm">{a.nom}</div>
                    <div className="text-gray-500 text-xs">{a.date}</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    Google
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-10">
            Note globale{' '}
            <span className="text-amber-400 font-bold">5 / 5</span> sur Google Business
          </p>
        </div>
      </Section>

      {/* CTA BANDEAU */}
      <div className="bg-orange-500 py-16 px-6 text-center">
        <h2
          className="text-2xl md:text-3xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Votre toiture a besoin d'un coup de propre ?
        </h2>
        <p className="text-orange-100 mb-8 max-w-xl mx-auto">
          Contactez-nous pour un devis gratuit et sans engagement. Nous intervenons rapidement
          dans tout le Nord (59).
        </p>
        <a
          href="tel:0682611689"
          className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-full text-lg hover:bg-orange-50 transition-colors shadow-lg"
        >
          <Phone size={20} />
          06 82 61 16 89
        </a>
      </div>

      {/* CONTACT */}
      <Section id="contact" className="py-24 px-6 bg-[#f8f6f2]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-orange-600">
              Nous contacter
            </span>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-[#1a2e4a] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Demandez votre devis gratuit
            </h2>
            <div className="w-12 h-1 bg-orange-500 rounded mb-8" />

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-[#1a2e4a]">Téléphone</div>
                  <a
                    href="tel:0682611689"
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    06 82 61 16 89
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-[#1a2e4a]">Adresse</div>
                  <div className="text-gray-600">
                    2 rue des Routoirs
                    <br />
                    59178 Hasnon (Nord)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-[#1a2e4a]">Horaires</div>
                  <div className="text-gray-600 text-sm space-y-0.5">
                    <div>Lun – Ven : 8h00 – 19h00</div>
                    <div>Samedi : 10h00 – 19h00</div>
                    <div className="text-gray-400">Dimanche : Fermé</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                  <FacebookIcon size={18} className="text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-[#1a2e4a]">Facebook</div>
                  <a
                    href="https://www.facebook.com/p/AV-RENOV-100063811934849/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    AV RENOV
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-full min-h-[320px] bg-gray-200">
            <iframe
              title="AV RENOV – Hasnon"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2517.562!2d3.389831!3d50.447761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2d40000000001%3A0x0!2s2+Rue+des+Routoirs%2C+59178+Hasnon!5e0!3m2!1sfr!2sfr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-[#1a2e4a] text-gray-400 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div
              className="text-xl font-bold text-white mb-1"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              AV <span className="text-orange-500">RENOV</span>
            </div>
            <div className="text-sm">
              2 rue des Routoirs – 59178 Hasnon · SIRET 495 034 407 00033
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm">
            <a
              href="tel:0682611689"
              className="text-white hover:text-orange-400 transition-colors font-medium"
            >
              06 82 61 16 89
            </a>
            <a
              href="https://www.facebook.com/p/AV-RENOV-100063811934849/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <FacebookIcon size={14} />
              Facebook
            </a>
          </div>

          <div className="text-sm text-center md:text-right">
            <div>© {new Date().getFullYear()} AV RENOV. Tous droits réservés.</div>
            <div className="text-gray-500 text-xs mt-1">
              Entrepreneur individuel · Hasnon, Nord (59)
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
