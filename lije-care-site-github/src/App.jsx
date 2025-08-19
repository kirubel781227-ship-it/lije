import React from "react";
import { HeartPulse, Stethoscope, UtensilsCrossed, Store, Phone, Mail, Send, ArrowRight } from "lucide-react";

const LOGO_EN = "/assets/logo-en.png";
const LOGO_AM = "/assets/logo-am.png";
const HERO_EN = "/assets/hero-en.jpg";
const HERO_AM = "/assets/hero-am.jpg";
const ABOUT_IMG_EN = "/assets/about-en.jpg";
const SERVICES_IMG_AM = "/assets/services-am.jpg";

const TELEGRAM_LINK = "https://t.me/lijecare";

const I18N = {
  en: {
    nav: { home: "Home", about: "About", services: "Services", partners: "Partners", contact: "Contact" },
    cta_get: "Get Our Services",
    hero_title: "Helping Ethiopian parents track and improve child health & nutrition.",
    hero_body: "Warm, culturally grounded, and expert-backed tools — from growth tracking and reminders to personalized meal plans and access to health professionals.",
    hero_primary: "Click here to get our services",
    hero_secondary: "Explore features",
    what_we_offer: "What We Offer",
    about_title: "About Lije Care",
    about_p1: "Lije Care is Ethiopia’s first personalized, expert-guided digital platform for children’s health and nutrition. We help parents manage daily health and nutrition decisions long before they reach the clinic.",
    vision: "Our Vision: To become the first line of trusted digital care for every Ethiopian child from birth.",
    mission: "Our Mission: To equip parents with culturally grounded, expert-backed tools to manage their child’s nutrition and health affordably, locally, and digitally.",
    services_title: "Our Services",
    s1_title: "Growth Tracking & Reminders",
    s1_text: "WHO-standard growth monitoring, vaccination alerts, and milestone notifications so parents can act early and confidently.",
    s2_title: "Expert Consultations",
    s2_text: "Licensed pediatricians, nutritionists, and culinarians available for chat or video sessions to provide reliable, personalized advice.",
    s3_title: "Personalized Meal Plans",
    s3_text: "AI-assisted meal plans tailored to Ethiopian foods, local availability, and each child’s specific needs.",
    s4_title: "Marketplace",
    s4_text: "Affordable nutrition products, utensils, and supplements in one place — curated for Ethiopian families.",
    partners_title: "Our Partners",
    partners_blurb: "We collaborate with leading organizations to strengthen Ethiopia’s child health ecosystem.",
    contact_title: "Get in touch",
    contact_blurb: 'We’re here for parents and partners. Reach out via the form, or use the quick contacts below.',
    footer_blurb: "Lije Care is Ethiopia’s first digital platform empowering parents to manage child health and nutrition — from birth, with expert guidance.",
    telegram_cta: "Get our services on Telegram",
    quick_links: "Quick Links",
    contact_social: "Contact & Social",
    stats_parents: "Parents community",
    stats_clients: "Paying clients",
    stats_modules: "Core modules",
    learn_more: "Learn more",
    kb_title: "Knowledge Base",
    kb_intro: "Expert-written guides on child nutrition, development, and parenting.",
    faq_title: "FAQ",
    faq_intro: "Short, direct answers to common questions.",
    privacy_title: "Privacy Policy",
    terms_title: "Terms of Use",
  },
  am: {
    nav: { home: "መነሻ", about: "ስለ ልጄ", services: "አገልግሎቶች", partners: "አጋሮች", contact: "አግኙን" },
    cta_get: "አገልግሎታችንን ይግቡ",
    hero_title: "ለኢትዮጵያዊ ወላጆች የልጆቻቸውን ጤና እና ምግብ ማሻሻል እንረዳለን።",
    hero_body: "ባህላዊ እና ባለሙያ የተደገፈ መመሪያ — እድገት መከታተያ፣ አስታዋሽ እና የግል ምናሌ እና ከባለሙያዎች ቀጥታ መዳረሻ።",
    hero_primary: "አገልግሎታችንን እዚህ ይግቡ",
    hero_secondary: "ባህሪያት ይመልከቱ",
    what_we_offer: "የምንሰጥዎት",
    about_title: "ስለ ልጄ ኬር",
    about_p1: "ልጄ ኬር ለህፃናት ጤና እና ምግብ እንክብካቤ የተግባራዊ መመሪያ የምትሰጥ የዲጂታል መድረክ ነው። ከክሊኒክ በፊት ወላጆች የዕለት ተዕለት ውሳኔዎችን እንዲያስተዳድሩ ይረዳል።",
    vision: "ራዕይ፡ ከተወለዱ ጊዜ ጀምሮ ለእያንዳንዱ ኢትዮጵያዊ ሕፃን የታመነ ዲጂታል እንክብካቤ መጀመሪያ መሆን።",
    mission: "ተልዕኮ፡ ወላጆች በአካባቢያዊ እና ባህላዊ የተላመዱ መሣሪያዎች በተመጣጣኝ ዋጋ የልጆቻቸውን ጤና እና ምግብ እንዲቆጣጠሩ ማብቃት።",
    services_title: "አገልግሎቶቻችን",
    s1_title: "የእድገት መከታተያ እና አስታዋሽ",
    s1_text: "በWHO መመሪያ የተመረጡ ጠረጴዛዎች፣ የክትባት አስታዋሽ እና የሚያሳስቡ ማስታወሻዎች።",
    s2_title: "ባለሙያ ምክር",
    s2_text: "ከፈቃደኛ ኑሮትሪሽኒስቶችና ህፃናት ሐኪሞች ጋር በቻት ወይም ቪዲዮ የሚሰጥ የአካባቢ ተስማሚ ምክር።",
    s3_title: "የግል ምናሌ",
    s3_text: "በኢትዮጵያ ምግቦች ላይ የተመሠረተ በኤ.አይ. የተደገፈ የምናሌ መመኪያ።",
    s4_title: "ገበያ",
    s4_text: "ለቤተሰቦች የተመረጡ ተመጣጣኝ ዋጋ ያላቸው ምርቶችና መጠቀሚያዎች።",
    partners_title: "አጋሮቻችን",
    partners_blurb: "የሕፃናት ጤናን ለማጠናከር ከተለያዩ ድርጅቶች ጋር እንሠራለን።",
    contact_title: "ያግኙን",
    contact_blurb: "ለወላጆችና ለአጋሮች እንገልጻለን። በቅፅ ወይም በቀጥታ ያግኙን።",
    footer_blurb: "ልጄ ኬር ከተወለዱ ጀምሮ የህፃናት ጤናና ምግብ ማስተባበር የሚረዳ የዲጂታል መድረክ ነው።",
    telegram_cta: "በቴሌግራም አግኙን",
    quick_links: "ፈጣን አገናኞች",
    contact_social: "መገናኛ እና ማህበራዊ",
    stats_parents: "የወላጆች ማህበር",
    stats_clients: "የክፍያ ደንበኞች",
    stats_modules: "ዋና ሞጁሎች",
    learn_more: "የበለጠ ይፋት",
    kb_title: "የእውቀት ቤት",
    kb_intro: "በባለሙያዎች የተዘጋጁ መመሪያዎች እና ጽሑፎች።",
    faq_title: "ፋቅዩ (ጥያቄ/መልስ)",
    faq_intro: "የተደጋጋሚ ጥያቄዎችን በአጭር መልስ እናቀርባለን።",
    privacy_title: "የግላዊነት ፖሊሲ",
    terms_title: "የአጠቃቀም ውሎች",
  }
};

export default function App() {
  const [route, setRoute] = React.useState(() => window.location.hash.replace('#', '') || '/');
  const [lang, setLang] = React.useState(() => localStorage.getItem('lije_lang') || 'en');

  React.useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace('#', '') || '/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const t = I18N[lang];
  const logo = lang === 'am' ? LOGO_AM : LOGO_EN;
  const heroImg = lang === 'am' ? HERO_AM : HERO_EN;

  function switchLang(next) {
    setLang(next);
    localStorage.setItem('lije_lang', next);
  }

  const navigate = React.useCallback((to) => {
    const path = ('/' + String(to).replace(/^#?\/?/, ''));
    if (window.location.hash !== '#' + path) window.location.hash = path;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen w-full">
      <SiteHeader t={t} logo={logo} lang={lang} onLangChange={switchLang} navigate={navigate} />
      {route === '/' && <HomePage t={t} heroImg={heroImg} navigate={navigate} />}
      {route === '/about' && <AboutPage t={t} />}
      {route === '/services' && <ServicesPage t={t} navigate={navigate} />}
      {route === '/partners' && <PartnersPage t={t} />}
      {route === '/contact' && <ContactPage t={t} />}
      {route === '/service/growth' && <ServiceDetailGrowth t={t} />}
      {route === '/service/consultations' && <ServiceDetailConsult t={t} />}
      {route === '/service/meal-plans' && <ServiceDetailMeals t={t} />}
      {route === '/service/marketplace' && <ServiceDetailMarket t={t} />}
      {route === '/knowledge' && <KnowledgePage t={t} navigate={navigate} />}
      {route === '/faq' && <FAQPage t={t} />}
      {route === '/privacy' && <PrivacyPage t={t} />}
      {route === '/terms' && <TermsPage t={t} />}
      <SiteFooter t={t} logo={logo} navigate={navigate} />
    </div>
  );
}

function SiteHeader({ t, logo, lang, onLangChange, navigate }) {
  return (
    <header className="sticky top-0 z-40 bg-[color:var(--brand-bg)] border-b border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <img src={logo} alt="Lije Care" className="h-10 w-auto" />
        <nav className="hidden md:flex items-center gap-8 text-[15px]">
          <a href="#/" onClick={(e)=>{e.preventDefault(); navigate('/');}} className="text-white hover:text-[color:var(--brand-primary)]">{t.nav.home}</a>
          <a href="#/about" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="text-white hover:text-[color:var(--brand-primary)]">{t.nav.about}</a>
          <a href="#/services" onClick={(e)=>{e.preventDefault(); navigate('/services');}} className="text-white hover:text-[color:var(--brand-primary)]">{t.nav.services}</a>
          <a href="#/partners" onClick={(e)=>{e.preventDefault(); navigate('/partners');}} className="text-white hover:text-[color:var(--brand-primary)]">{t.nav.partners}</a>
          <a href="#/contact" onClick={(e)=>{e.preventDefault(); navigate('/contact');}} className="text-white hover:text-[color:var(--brand-primary)]">{t.nav.contact}</a>
        </nav>
        <div className="flex items-center gap-3">
          <LangToggle lang={lang} onChange={onLangChange} />
          <a href="https://t.me/lijecare" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text_black shadow-sm hover:shadow-md" style={{ backgroundColor: 'var(--brand-primary)', color: '#000' }}>{t.cta_get}</a>
        </div>
      </div>
    </header>
  );
}

function LangToggle({ lang, onChange }) {
  return (
    <div className="inline-flex rounded-full border border-white/20 text-white overflow-hidden text-xs">
      <button onClick={() => onChange('en')} className={\`px-3 py-2 \${lang==='en' ? 'bg-white text-black' : 'hover:bg-white/10'}\`}>EN</button>
      <button onClick={() => onChange('am')} className={\`px-3 py-2 \${lang==='am' ? 'bg-white text-black' : 'hover:bg-white/10'}\`}>አማ</button>
    </div>
  );
}

function HomePage({ t, heroImg, navigate }) {
  return (
    <>
      <section id="home" className="relative overflow-hidden bg-[color:var(--brand-bg)]">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-white">{t.hero_title}</h1>
            <p className="mt-4 text-base md:text-lg text-[color:var(--brand-muted)] max-w-prose">{t.hero_body}</p>
            <div className="mt-6 flex flex_wrap items-center gap-3">
              <a href="https://t.me/lijecare" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold" style={{ backgroundColor: 'var(--brand-primary)', color:'#000' }}>{t.hero_primary}</a>
              <a href="#/services" onClick={(e)=>{e.preventDefault(); navigate('/services');}} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold text-white border border-white">{t.hero_secondary}</a>
            </div>
          </div>
          <div className="relative">
            <img src={heroImg} alt="Lije Care Family" className="rounded-3xl shadow-md" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg_white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-4xl font-extrabold text-[color:var(--brand-bg)]">{t.what_we_offer}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ServiceCard icon={<HeartPulse className="h-6 w-6" />} title={t.s1_title} text={t.s1_text} />
            <ServiceCard icon={<Stethoscope className="h-6 w-6" />} title={t.s2_title} text={t.s2_text} />
            <ServiceCard icon={<UtensilsCrossed className="h-6 w-6" />} title={t.s3_title} text={t.s3_text} />
            <ServiceCard icon={<Store className="h-6 w-6" />} title={t.s4_title} text={t.s4_text} />
          </div>
        </div>
      </section>

      <PartnersStrip t={t} />
    </>
  );
}

function AboutPage({ t }) {
  return (
    <section id="about" className="py-16 md:py-20 bg-white text-[color:var(--brand-bg)]">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl md:text-4xl font-extrabold">{t.about_title}</h2>
          <p className="mt-4 text-[15px] md:text-base leading-relaxed">{t.about_p1}</p>
          <p className="mt-3 text-[15px] md:text-base leading-relaxed">{t.vision}</p>
          <p className="mt-2 text-[15px] md:text-base leading-relaxed">{t.mission}</p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <StatCard label={t.stats_parents} value="1,300+" />
            <StatCard label={t.stats_clients} value="31" />
            <StatCard label={t.stats_modules} value="2/4" />
          </div>
        </div>
        <div>
          <img src={ABOUT_IMG_EN} alt="About Lije Care" className="rounded-3xl shadow-md" />
        </div>
      </div>
    </section>
  );
}

function ServicesPage({ t, navigate }) {
  return (
    <section id="services" className="py-16 md:py-20 bg-[color:var(--brand-bg)] text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-4xl font-extrabold">{t.services_title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <button onClick={()=>navigate('/service/growth')} className="text-left group rounded-3xl p-5 bg-white/10 border border-white/10 hover:bg-white/15 transition">
            <div className="flex items-center gap-3"><HeartPulse className="h-6 w-6" /><span className="font-extrabold">{t.s1_title}</span></div>
            <p className="mt-2 text-sm opacity-90">{t.s1_text}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm opacity-90 group-hover:opacity-100">{t.learn_more}<ArrowRight className="h-4 w-4"/></div>
          </button>
          <button onClick={()=>navigate('/service/consultations')} className="text-left group rounded-3xl p-5 bg-white/10 border border-white/10 hover:bg-white/15 transition">
            <div className="flex items-center gap-3"><Stethoscope className="h-6 w-6" /><span className="font-extrabold">{t.s2_title}</span></div>
            <p className="mt-2 text-sm opacity-90">{t.s2_text}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm opacity-90 group-hover:opacity-100">{t.learn_more}<ArrowRight className="h-4 w-4"/></div>
          </button>
          <button onClick={()=>navigate('/service/meal-plans')} className="text-left group rounded-3xl p-5 bg-white/10 border border-white/10 hover:bg-white/15 transition">
            <div className="flex items-center gap-3"><UtensilsCrossed className="h-6 w-6" /><span className="font-extrabold">{t.s3_title}</span></div>
            <p className="mt-2 text-sm opacity-90">{t.s3_text}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm opacity-90 group-hover:opacity-100">{t.learn_more}<ArrowRight className="h-4 w-4"/></div>
          </button>
          <button onClick={()=>navigate('/service/marketplace')} className="text-left group rounded-3xl p-5 bg-white/10 border border-white/10 hover:bg-white/15 transition">
            <div className="flex items-center gap-3"><Store className="h-6 w-6" /><span className="font-extrabold">{t.s4_title}</span></div>
            <p className="mt-2 text-sm opacity-90">{t.s4_text}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm opacity-90 group-hover:opacity-100">{t.learn_more}<ArrowRight className="h-4 w-4"/></div>
          </button>
        </div>
        <div className="mt-10 max-w-4xl mx-auto">
          <img src={SERVICES_IMG_AM} alt="Services imagery" className="rounded-3xl shadow-md mx-auto" />
        </div>
      </div>
    </section>
  );
}

function PageShell({ title, children }) {
  return (
    <section className="py-16 md:py-20 bg_white text-[color:var(--brand-bg)]">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-2xl md:text-4xl font-extrabold">{title}</h1>
        <div className="mt-6 prose prose-sm md:prose-base max-w-none text-[color:var(--brand-bg)]">{children}</div>
      </div>
    </section>
  );
}

function ServiceDetailGrowth({ t }) {
  return (
    <PageShell title={t.s1_title}>
      <p>Track growth using WHO standards adapted to Ethiopia. Visualize BMI, MUAC, weight-for-height, and height-for-age over time. Get timely reminders for check-ups and vaccinations so you act early.</p>
      <ul>
        <li>Inputs: age, sex, height, weight, MUAC.</li>
        <li>Outputs: BMI-for-age, MUAC-for-age, weight-for-height Z-scores and interpretations.</li>
        <li>Reminders: vaccination schedule, milestone nudges.</li>
      </ul>
      <p className="text-xs opacity-70">Note: This website is a mockup. Calculators shown here are illustrative; clinical decisions require a professional.</p>
    </PageShell>
  );
}
function ServiceDetailConsult({ t }) {
  return (
    <PageShell title={t.s2_title}>
      <p>Chat or video with licensed pediatricians, nutritionists, and culinarians. Consultations are designed to be affordable and localized to Ethiopian realities.</p>
      <ul>
        <li>Channels: secure text chat and scheduled video.</li>
        <li>Experts: pediatricians, nutritionists, culinarians.</li>
        <li>Payments: local gateways (Telebirr, Chapa) – app-integrated, not on this marketing site.</li>
      </ul>
    </PageShell>
  );
}
function ServiceDetailMeals({ t }) {
  return (
    <PageShell title={t.s3_title}>
      <p>Receive culturally tailored meal plans matched to age, allergies, and family routines. Built from an Ethiopian ingredient library with nutrition breakdowns.</p>
      <ul>
        <li>Personalization: age, dietary needs, preferences.</li>
        <li>Tools: portion calculator, recipe steps, substitutions for local availability.</li>
        <li>Output: printable weekly plan with shopping list.</li>
      </ul>
    </PageShell>
  );
}
function ServiceDetailMarket({ t }) {
  return (
    <PageShell title={t.s4_title}>
      <p>Curated products for child nutrition and feeding: baby foods, utensils, supplements, and more — sourced locally where possible.</p>
      <ul>
        <li>Discovery: browse by age and category.</li>
        <li>Payments: Telebirr, Chapa (handled in-app).</li>
        <li>Goal: quality, availability, and fair pricing for families.</li>
      </ul>
    </PageShell>
  );
}

function KnowledgePage({ t, navigate }) {
  return (
    <section className="py-16 md:py-20 bg_white text-[color:var(--brand-bg)]">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-4xl font-extrabold">{t.kb_title}</h2>
        <p className="mt-3 text-sm md:text-base">{t.kb_intro}</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <ArticleCard title="Best Iron-Rich Foods for Toddlers" onClick={()=>navigate('/knowledge')} />
          <ArticleCard title="When to Introduce Peanut & Egg Safely" onClick={()=>navigate('/knowledge')} />
          <ArticleCard title="MUAC at Home: A Simple Guide" onClick={()=>navigate('/knowledge')} />
        </div>
      </div>
    </section>
  );
}
function ArticleCard({ title, onClick }) {
  return (
    <button onClick={onClick} className="text-left rounded-2xl border border-black/5 p-4 hover:shadow">
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-gray-600">Expert-authored • 5 min read</div>
    </button>
  );
}

function FAQPage({ t }) {
  return (
    <section className="py-16 md:py-20 bg_white text-[color:var(--brand-bg)]">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-2xl md:text-4xl font-extrabold">{t.faq_title}</h2>
        <p className="mt-3 text-sm md:text-base">{t.faq_intro}</p>
        <div className="mt-8 space-y-6">
          <FaqItem q="Is Lije Care a medical provider?" a="No. We provide guidance and tools; licensed professionals offer consultations. For emergencies, call your local provider immediately." />
          <FaqItem q="Do you support Telebirr/Chapa?" a="Yes, in the app. This website is for information; payments happen in the service app." />
          <FaqItem q="Which ages do you cover?" a="From 6 months to 13 years, aligned with our current SRS scope." />
        </div>
      </div>
    </section>
  );
}
function FaqItem({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border border-black/5 rounded-2xl p-4">
      <button onClick={()=>setOpen(!open)} className="w-full text-left font-semibold">{q}</button>
      {open && <p className="mt-2 text-sm text-gray-700">{a}</p>}
    </div>
  );
}

function PartnersStrip({ t }) {
  return (
    <section className="py-12 bg_white">
      <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-center text-lg font-semibold text-[color:var(--brand-bg)]">{t.partners_title}</h3>
        <p className="mt-2 text-center text-sm text-gray-600">{t.partners_blurb}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-10">
          <img src="/assets/partner-mark.png" alt="Partner logo" className="h-12 opacity-80 hover:opacity-100 transition" />
          <img src="/assets/partner-1.jpg" alt="Partner logo" className="h-12 opacity-80 hover:opacity-100 transition" />
          <img src="/assets/partner-2.jpg" alt="Partner logo" className="h-12 opacity-80 hover:opacity-100 transition" />
        </div>
      </div>
    </section>
  );
}
function PartnersPage({ t }) { return <PartnersStrip t={t} /> }

function ContactPage({ t }) {
  return (
    <section id="contact" className="py-16 md:py-20 bg_white text-[color:var(--brand-bg)]">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h3 className="text-2xl md:text-4xl font-extrabold">{t.contact_title}</h3>
          <p className="mt-3 text-[15px] md:text-base">{t.contact_blurb}</p>
          <ul className="mt-6 space-y-3 text-[15px] md:text-base">
            <li className="flex items-center gap-3"><Phone className="h-5 w-5" style={{color:'var(--brand-primary)'}}/> +251 (0) 900 000 000</li>
            <li className="flex items-center gap-3"><Mail className="h-5 w-5" style={{color:'var(--brand-primary)'}}/> hello@lijecare.com</li>
          </ul>
          <a href="https://t.me/lijecare" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold" style={{ backgroundColor: 'var(--brand-primary)', color:'#000' }}>{t.telegram_cta}</a>
        </div>

        {/* Netlify-enabled form */}
        <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" className="rounded-3xl bg-[color:var(--brand-card)] text-black border border-black/5 shadow p-6">
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>Don’t fill this out: <input name="bot-field" /></label>
          </p>
          <div className="grid gap-4">
            <Field label="Name / ስም" name="name" placeholder="Your full name" />
            <Field label="Email / ኢሜል" name="email" type="email" placeholder="you@example.com" />
            <Field label="Message / መልዕክት" name="message" as="textarea" placeholder="Tell us how we can help" rows={5} />
            <button type="submit" className="mt-2 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold self-start" style={{ backgroundColor: 'var(--brand-primary)', color:'#000' }}><Send className="h-4 w-4" /> Send Message</button>
          </div>
        </form>
      </div>
      <div className="mt-10 max-w-4xl mx-auto">
        <img src={HERO_AM} alt="Contact Lije Care" className="rounded-3xl shadow-md mx-auto" />
      </div>
    </section>
  );
}

function SiteFooter({ t, logo, navigate }) {
  return (
    <footer className="bg-[color:var(--brand-bg)] text-white border-t">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-4 gap-8 items-start">
        <div>
          <img src={logo} alt="Lije Care" className="h-10 w-auto" />
          <p className="mt-3 text-sm max-w-sm">{t.footer_blurb}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">{t.quick_links}</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#/" onClick={(e)=>{e.preventDefault(); navigate('/');}} className="hover:text-[color:var(--brand-primary)]">{t.nav.home}</a></li>
            <li><a href="#/about" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-[color:var(--brand-primary)]">{t.nav.about}</a></li>
            <li><a href="#/services" onClick={(e)=>{e.preventDefault(); navigate('/services');}} className="hover:text-[color:var(--brand-primary)]">{t.nav.services}</a></li>
            <li><a href="#/partners" onClick={(e)=>{e.preventDefault(); navigate('/partners');}} className="hover:text-[color:var(--brand-primary)]">{t.nav.partners}</a></li>
            <li><a href="#/contact" onClick={(e)=>{e.preventDefault(); navigate('/contact');}} className="hover:text-[color:var(--brand-primary)]">{t.nav.contact}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Resources</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#/knowledge" onClick={(e)=>{e.preventDefault(); navigate('/knowledge');}} className="hover:text-[color:var(--brand-primary)]">{I18N.en.kb_title}</a></li>
            <li><a href="#/faq" onClick={(e)=>{e.preventDefault(); navigate('/faq');}} className="hover:text-[color:var(--brand-primary)]">{I18N.en.faq_title}</a></li>
            <li><a href="#/privacy" onClick={(e)=>{e.preventDefault(); navigate('/privacy');}} className="hover:text-[color:var(--brand-primary)]">{I18N.en.privacy_title}</a></li>
            <li><a href="#/terms" onClick={(e)=>{e.preventDefault(); navigate('/terms');}} className="hover:text-[color:var(--brand-primary)]">{I18N.en.terms_title}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">{t.contact_social}</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Phone: +251 (0) 900 000 000</li>
            <li>Email: hello@lijecare.com</li>
            <li><a href="https://t.me/lijecare" className="text-[color:var(--brand-primary)] underline">Telegram: @lijecare</a></li>
          </ul>
          <div className="mt-3 flex items-center gap-4 text-white/80">
            <a aria-label="Facebook" href="#" className="hover:text-white">FB</a>
            <a aria-label="Instagram" href="#" className="hover:text-white">IG</a>
            <a aria-label="TikTok" href="#" className="hover:text-white">TT</a>
            <a aria-label="YouTube" href="#" className="hover:text-white">YT</a>
          </div>
        </div>
      </div>
      <div className="pb-8 text-center text-xs">© {new Date().getFullYear()} Zikollab Technology PLC — Lije Care</div>
    </footer>
  );
}

function PrivacyPage({ t }) {
  return (
    <PageShell title={t.privacy_title}>
      <p>This marketing site stores minimal data (language preference). Our service app follows strict privacy controls, role-based access, and local payment compliance. Do not submit personal medical data through public forms.</p>
    </PageShell>
  );
}
function TermsPage({ t }) {
  return (
    <PageShell title={t.terms_title}>
      <p>Information on this website is for education and marketing. It is not a substitute for professional medical advice, diagnosis, or treatment.</p>
    </PageShell>
  );
}

function ServiceCard({ icon, title, text }) {
  return (
    <div className="rounded-3xl p-5 bg-white border border-black/5 shadow-sm hover:shadow transition-shadow">
      <div className="flex items-center gap-3 text-[color:var(--brand-bg)]">{icon}</div>
      <h4 className="mt-4 text-[17px] font-extrabold text-[color:var(--brand-bg)]">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-[color:var(--brand-card)] p-4 text-center shadow-sm">
      <div className="text-2xl font-extrabold text-[color:var(--brand-bg)]">{value}</div>
      <div className="text-xs text-gray-600 mt-1">{label}</div>
    </div>
  );
}

function Field({ label, name, as, rows, type = "text", placeholder }) {
  const InputTag = as === 'textarea' ? 'textarea' : 'input';
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <InputTag name={name} rows={rows} type={type} placeholder={placeholder} className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--brand-primary)]" />
    </label>
  );
}
