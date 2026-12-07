import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Menu, X, ChevronDown, Monitor, PanelsTopLeft,
  Wrench, Settings2, Lightbulb, Building2, Hotel, ShoppingBag, CalendarDays,
  MapPin, Phone, Mail, Send, CheckCircle2, Instagram, Facebook, Linkedin,
  Play, Zap, ShieldCheck, Sparkles, Sun, Moon
} from 'lucide-react';
import './styles.css';

const copy = {
  fr: {
    nav: ['Accueil','Qui sommes-nous','Nos solutions','Nos réalisations','Contact'],
    eyebrow: 'EXPERT EN AFFICHAGE DIGITAL',
    heroA: 'VOTRE VISION.',
    heroB: 'NOS ÉCRANS.',
    heroText: "Nous donnons vie à vos idées grâce à des solutions d'affichage LED innovantes, performantes et sur mesure.",
    explore: 'Découvrir nos solutions', quote: 'Demander un devis',
    scroll: 'DÉFILER POUR EXPLORER',
    trusted: 'LA TECHNOLOGIE AU SERVICE DE VOTRE VISIBILITÉ',
    introTag: '01 / QUI SOMMES-NOUS',
    introTitle: 'Nous transformons les espaces en expériences visuelles.',
    introText: "GLOBAL DATA accompagne les entreprises, institutions et marques dans leurs projets d'affichage digital. De l'étude à l'installation, nous concevons des solutions LED adaptées à chaque espace et à chaque objectif.",
    learn: 'En savoir plus',
    stat1: 'Solutions visuelles', stat2: 'Étude & installation', stat3: 'Accompagnement',
    solutionsTag: '02 / CE QUE NOUS FAISONS',
    solutionsTitle: 'Une solution pour chaque vision.',
    solutionsText: "Des écrans publicitaires aux installations événementielles, découvrez notre savoir-faire.",
    categories: [
      ['Écrans LED indoor & outdoor','Des écrans haute définition pour vos espaces intérieurs et extérieurs.'],
      ['Écrans géants & événementiels','Des dispositifs immersifs pour vos événements, salons et spectacles.'],
      ['Écrans transparents & vitrines','Mettez vos vitrines en mouvement sans masquer vos espaces.'],
      ['Écrans flexibles & courbés','Des formats créatifs qui épousent votre architecture.'],
      ['Smart boards & interactifs','Des surfaces tactiles pour collaborer, présenter et apprendre.'],
      ['Installation & maintenance','Une prise en charge technique de l’étude à la mise en service.']
    ],
    sectorsTag: 'NOS DOMAINES D’APPLICATION',
    sectors: ['Hôtels & restaurants','Commerces & pharmacies','Stades & événements','Centres commerciaux','Salles de conférence','Transport & espaces publics'],
    workTag: '03 / NOS RÉALISATIONS',
    workTitle: 'La visibilité prend une nouvelle dimension.',
    workText: 'Chaque projet est une nouvelle occasion de faire passer un message avec impact.',
    projects: ['Affichage urbain','Retail & vitrines','Événementiel','Écrans architecturaux'],
    processTag: '04 / NOTRE MÉTHODE',
    processTitle: 'De votre idée à l’écran.',
    steps: [['Écoute & conseil','Nous comprenons vos besoins, votre espace et vos objectifs.'],['Étude & conception','Nous définissons la solution technique et visuelle adaptée.'],['Installation','Nos équipes assurent une mise en place soignée et sécurisée.'],['Suivi & support','Nous restons à vos côtés pour la maintenance et l’assistance.']],
    ctaTag: 'UN PROJET EN TÊTE ?',
    ctaTitle: 'Faisons briller votre prochain projet.',
    ctaText: 'Parlons de votre besoin. Notre équipe vous accompagne pour imaginer la solution LED qui vous ressemble.',
    ctaButton: 'Parler à un expert',
    contactTag: '05 / CONTACT',
    contactTitle: 'Donnons vie à votre projet.',
    contactText: 'Décrivez-nous votre besoin. Nous vous répondrons dans les meilleurs délais.',
    name: 'Nom complet', email: 'Adresse e-mail', phone: 'Téléphone', subject: 'Type de projet', message: 'Parlez-nous de votre projet',
    send: 'Envoyer la demande', sending: 'Préparation du message…',
    address: 'Adresse', alger: 'Alger, Algérie', oran: 'Oran, Algérie',
    footer: 'Des solutions LED sur mesure pour une visibilité qui marque les esprits.',
    rights: 'Tous droits réservés.',
    menu: 'Menu',
    subjects: ['Écran LED indoor / outdoor','Écran géant événementiel','Écran transparent / vitrine','Écran flexible / courbé','Smart board interactif','Installation & maintenance','Autre demande'],
    required: 'Veuillez renseigner votre nom, votre e-mail et votre message.',
    formNote: 'Le formulaire prépare un e-mail à envoyer depuis votre application de messagerie.'
  },
  en: {
    nav: ['Home','About us','Solutions','Our work','Contact'],
    eyebrow: 'DIGITAL DISPLAY EXPERTS',
    heroA: 'YOUR VISION.',
    heroB: 'OUR SCREENS.',
    heroText: 'We bring ideas to life with innovative, high-performance and tailor-made LED display solutions.',
    explore: 'Explore our solutions', quote: 'Request a quote', scroll: 'SCROLL TO EXPLORE',
    trusted: 'TECHNOLOGY THAT AMPLIFIES YOUR VISIBILITY',
    introTag: '01 / WHO WE ARE',
    introTitle: 'We turn spaces into visual experiences.',
    introText: 'GLOBAL DATA supports businesses, institutions and brands with digital display projects. From planning to installation, we create LED solutions tailored to every space and objective.',
    learn: 'Discover more',
    stat1: 'Visual solutions', stat2: 'Planning & installation', stat3: 'Ongoing support',
    solutionsTag: '02 / WHAT WE DO', solutionsTitle: 'A solution for every vision.',
    solutionsText: 'From advertising displays to event installations, discover our expertise.',
    categories: [
      ['Indoor & outdoor LED screens','High-definition displays for indoor and outdoor environments.'],
      ['Giant & event screens','Immersive display systems for events, exhibitions and shows.'],
      ['Transparent & window displays','Bring your storefront to life without blocking the view.'],
      ['Flexible & curved screens','Creative formats that adapt to your architecture.'],
      ['Smart & interactive boards','Touch-enabled surfaces for collaboration, presenting and learning.'],
      ['Installation & maintenance','Technical support from planning through commissioning.']
    ],
    sectorsTag: 'WHERE OUR SOLUTIONS SHINE',
    sectors: ['Hotels & restaurants','Retail & pharmacies','Stadiums & events','Shopping centres','Conference rooms','Transport & public spaces'],
    workTag: '03 / SELECTED WORK', workTitle: 'Visibility, reimagined.',
    workText: 'Every project is an opportunity to make a message impossible to miss.',
    projects: ['Urban advertising','Retail & storefronts','Events','Architectural displays'],
    processTag: '04 / HOW WE WORK', processTitle: 'From your idea to the screen.',
    steps: [['Listen & advise','We understand your needs, space and objectives.'],['Plan & design','We define the right technical and visual solution.'],['Install','Our team delivers a careful and secure installation.'],['Support','We stay by your side for maintenance and assistance.']],
    ctaTag: 'HAVE A PROJECT IN MIND?', ctaTitle: 'Let’s make your next project shine.',
    ctaText: 'Tell us what you have in mind. Our team will help shape the LED solution that fits your goals.',
    ctaButton: 'Talk to an expert', contactTag: '05 / CONTACT', contactTitle: 'Let’s bring your project to life.',
    contactText: 'Tell us what you need and our team will get back to you.',
    name: 'Full name', email: 'Email address', phone: 'Phone', subject: 'Project type', message: 'Tell us about your project',
    send: 'Send enquiry', sending: 'Preparing message…', address: 'Address', alger: 'Algiers, Algeria', oran: 'Oran, Algeria',
    footer: 'Tailor-made LED solutions for visibility that makes an impact.', rights: 'All rights reserved.', menu: 'Menu',
    subjects: ['Indoor / outdoor LED screen','Giant event screen','Transparent / window display','Flexible / curved screen','Interactive smart board','Installation & maintenance','Other enquiry'],
    required: 'Please enter your name, email and message.', formNote: 'The form prepares an email for you to send from your mail application.'
  },
  ar: {
    nav: ['الرئيسية','من نحن','حلولنا','أعمالنا','اتصل بنا'],
    eyebrow: 'خبراء الشاشات الرقمية',
    heroA: 'رؤيتكم.',
    heroB: 'شاشاتنا.',
    heroText: 'نحوّل أفكاركم إلى واقع من خلال حلول شاشات LED مبتكرة وعالية الأداء ومصممة حسب الطلب.',
    explore: 'اكتشف حلولنا', quote: 'اطلب عرض سعر', scroll: 'مرّر لاكتشاف المزيد',
    trusted: 'تكنولوجيا تعزز حضوركم ورؤيتكم',
    introTag: '01 / من نحن',
    introTitle: 'نحوّل المساحات إلى تجارب بصرية.',
    introText: 'ترافق GLOBAL DATA المؤسسات والشركات والعلامات التجارية في مشاريع العرض الرقمي. من الدراسة إلى التركيب، نصمم حلول LED تناسب كل مساحة وكل هدف.',
    learn: 'اكتشف المزيد',
    stat1: 'حلول بصرية', stat2: 'دراسة وتركيب', stat3: 'مرافقة تقنية',
    solutionsTag: '02 / ماذا نقدم', solutionsTitle: 'حل لكل رؤية.',
    solutionsText: 'من الشاشات الإعلانية إلى تجهيزات الفعاليات، اكتشفوا خبرتنا.',
    categories: [
      ['شاشات LED داخلية وخارجية','شاشات عالية الدقة للمساحات الداخلية والخارجية.'],
      ['الشاشات العملاقة والفعاليات','حلول عرض مميزة للفعاليات والمعارض والعروض.'],
      ['الشاشات الشفافة والواجهات','أضف الحركة إلى واجهتك دون حجب الرؤية.'],
      ['الشاشات المرنة والمنحنية','أشكال إبداعية تتناسب مع هندسة المكان.'],
      ['السبورات الذكية والتفاعلية','شاشات باللمس للتعاون والعرض والتعلّم.'],
      ['التركيب والصيانة','مرافقة تقنية من الدراسة إلى التشغيل.']
    ],
    sectorsTag: 'مجالات الاستخدام', sectors: ['الفنادق والمطاعم','المتاجر والصيدليات','الملاعب والفعاليات','المراكز التجارية','قاعات المؤتمرات','النقل والأماكن العامة'],
    workTag: '03 / أعمالنا', workTitle: 'رؤية أكبر وتأثير أقوى.',
    workText: 'كل مشروع فرصة لإيصال رسالتكم بطريقة لا تُنسى.',
    projects: ['الإعلانات الحضرية','المتاجر والواجهات','الفعاليات','الشاشات المعمارية'],
    processTag: '04 / طريقتنا', processTitle: 'من الفكرة إلى الشاشة.',
    steps: [['الاستماع والاستشارة','نفهم احتياجاتكم والمساحة والأهداف.'],['الدراسة والتصميم','نحدد الحل التقني والبصري الأنسب.'],['التركيب','يتكفل فريقنا بتركيب دقيق وآمن.'],['المتابعة والدعم','نبقى إلى جانبكم للصيانة والمساعدة.']],
    ctaTag: 'هل لديكم مشروع؟', ctaTitle: 'لنجعل مشروعكم القادم أكثر إشراقاً.',
    ctaText: 'أخبرونا عن احتياجاتكم، وسنرافقكم لاختيار حل LED المناسب لأهدافكم.',
    ctaButton: 'تحدث مع خبير', contactTag: '05 / اتصل بنا', contactTitle: 'لنبدأ مشروعكم معاً.',
    contactText: 'أخبرونا عن طلبكم وسيتواصل معكم فريقنا.',
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'رقم الهاتف', subject: 'نوع المشروع', message: 'حدثنا عن مشروعك',
    send: 'إرسال الطلب', sending: 'جارٍ تجهيز الرسالة…', address: 'العنوان', alger: 'الجزائر العاصمة', oran: 'وهران',
    footer: 'حلول LED مصممة خصيصاً لحضور بصري مؤثر.', rights: 'جميع الحقوق محفوظة.', menu: 'القائمة',
    subjects: ['شاشة LED داخلية / خارجية','شاشة عملاقة للفعاليات','شاشة شفافة / واجهة','شاشة مرنة / منحنية','سبورة ذكية تفاعلية','التركيب والصيانة','طلب آخر'],
    required: 'يرجى إدخال الاسم والبريد الإلكتروني والرسالة.', formNote: 'سيتم تجهيز رسالة بريد إلكتروني لإرسالها عبر تطبيق البريد.'
  }
};

const solutionImages = [
  // 1. Indoor & outdoor LED screens
  'https://tepixel.com/wp-content/uploads/2022/07/Aluno-outdoor-led-screen-profile.jpg',

  // 2. Giant & event screens
  'https://img.ledscreen-displays.com/photo/pt215625021-high_refresh_led_video_wall_screen_advertising_stadium_stage_waterproof_p4_outdoor_led_display.jpg',

  // 3. Transparent LED displays
  'https://www.ledlightsworld.com/cdn/shop/articles/23f143b9-b9a1-4b50-b1d6-bcb05ef38310.jpg?v=1747822915',

  // 4. Flexible & curved LED screens
  'https://www.reissopto.com/uploadfile/ueditor/image/202509/175749502084dab6.webp',

  // 5. Smart & interactive displays
  'https://image.made-in-china.com/2f0j00tyQcMwzsbpqY/Crystal-Clear-3D-Transparent-Wall-LED-Screen-Indoor-Outdoor-Advertising-Digital-Billboard-LED-Screen-Transparent-LED-Display-for-Retail-Stores.jpg',

  // 6. Installation & maintenance
  'https://sashabd.com/images/blog/blog8.webp'
];

const projectImages = [
  // Urban advertising
  'https://tepixel.com/wp-content/uploads/2022/07/Aluno-outdoor-led-screen-profile.jpg',

  // Retail & storefronts
  'https://image.made-in-china.com/2f0j00JqAvGOQnPBoM/P3-91-Shopping-Mall-Elevator-Retail-Store-Advertising-Transparent-Glass-Light-Emitting-Diode-Window-Clear-LED-Video-Display-Screen.jpg',

  // Events
  'https://img.ledscreen-displays.com/photo/pt215625021-high_refresh_led_video_wall_screen_advertising_stadium_stage_waterproof_p4_outdoor_led_display.jpg',

  // Architectural displays
  'https://image.made-in-china.com/2f0j00kDtcgVnFAaqA/Quality-High-Resolution-Full-Color-High-Transparency-LED-Display-China-Music-Video-Wall.jpg'
];

const icons = [Monitor, PanelsTopLeft, Lightbulb, Sparkles, Building2, Wrench];
const sectorsIcons = [Hotel, ShoppingBag, CalendarDays, Building2, PanelsTopLeft, MapPin];

function App() {
  const [lang, setLang] = useState('fr');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gd-theme') || 'light';
  });
  
  useEffect(() => {
    localStorage.setItem('gd-theme', theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(current => current === 'light' ? 'dark' : 'light');
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({name:'', email:'', phone:'', subject:'', message:''});
  const [notice, setNotice] = useState('');
  const t = copy[lang];
  const rtl = lang === 'ar';
  const go = (id) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenuOpen(false); };
  const update = (e) => setForm({...form, [e.target.name]: e.target.value});
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setNotice(t.required); return; }
    const subject = encodeURIComponent(`GLOBAL DATA — ${form.subject || 'Nouvelle demande'}`);
    const body = encodeURIComponent(`${t.name}: ${form.name}\n${t.email}: ${form.email}\n${t.phone}: ${form.phone}\n${t.subject}: ${form.subject}\n\n${form.message}`);
    window.location.href = `mailto:sanglobaldata@gmail.com?subject=${subject}&body=${body}`;
    setNotice(t.formNote);
  };

  return (
    <div
      className={`app ${rtl ? 'rtl' : ''}`}
      data-theme={theme}
      dir={rtl ? 'rtl' : 'ltr'}
    >
    <header className="header">
      <a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}} aria-label="GLOBAL DATA home">
        <span className="brand-mark"><span></span><span></span></span>
        <span className="brand-name">GLOBAL<span>DATA</span><small>LED DISPLAY SOLUTIONS</small></span>
      </a>
      <nav className="desktop-nav">{t.nav.map((n,i)=><button key={n} onClick={()=>go(['home','about','solutions','work','contact'][i])} className={i===0?'active':''}>{n}</button>)}</nav>
      <div className="header-actions">
        <div className="lang-switch" aria-label="Language selector">
          {['fr','ar','en'].map(l=><button key={l} onClick={()=>setLang(l)} className={lang===l?'selected':''}>{l.toUpperCase()}</button>)}
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Activate dark mode' : 'Activate light mode'}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
        </button>
        <button className="header-cta" onClick={()=>go('contact')}>{t.quote}<ArrowUpRight size={16}/></button>
        <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      </div>
      {menuOpen && <div className="mobile-menu"><div className="mobile-menu-title">{t.menu}</div>{t.nav.map((n,i)=><button key={n} onClick={()=>go(['home','about','solutions','work','contact'][i])}>{n}<ArrowUpRight size={16}/></button>)}</div>}
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg"></div><div className="hero-overlay"></div>
        <div className="hero-grid"></div>
        <div className="hero-content">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="eyebrow"><span className="eyebrow-line"></span>{t.eyebrow}</motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1}}>{t.heroA}<br/><span>{t.heroB}</span></motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.25}}>{t.heroText}</motion.p>
          <motion.div className="hero-buttons" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}}>
            <button className="btn-primary" onClick={()=>go('solutions')}>{t.explore}<ArrowUpRight size={17}/></button>
            <button className="btn-ghost" onClick={()=>go('contact')}>{t.quote}<ArrowRight size={17}/></button>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>{t.scroll}</span><span className="scroll-line"></span><span>36°43' N&nbsp; 3°05' E</span></div>
        <div className="hero-index"><b>01</b><span>/</span>05</div>
        <div className="hero-vertical">GLOBAL DATA — LED DISPLAY SOLUTIONS</div>
      </section>

      <div className="trust-strip"><span className="red-dot"></span>{t.trusted}<span className="trust-rule"></span><span className="trust-brand">GLOBAL DATA®</span></div>

      <section className="section about-section" id="about">
        <div className="section-label"><span>{t.introTag}</span><span className="label-rule"></span></div>
        <div className="about-grid">
          <div className="about-copy"><h2>{t.introTitle}</h2><p>{t.introText}</p><button className="text-link" onClick={()=>go('contact')}>{t.learn}<ArrowUpRight size={18}/></button></div>
          
<div className="about-visual">
  <img
    src="https://www.atolyeajans.com.tr/resources/uploads/editor/ddfe2b04a84092314948f2fc3fc7e2e0.png"
    alt="Professional indoor LED video wall installation"
  />
  <div className="visual-stamp">
    <span>GD</span>
    <small>DISPLAY<br/>TECHNOLOGY</small>
  </div>
  <div className="visual-caption">01 — DIGITAL IMPACT</div>
</div>

        </div>
        <div className="stats"><div><strong>LED</strong><span>{t.stat1}</span></div><div><strong>360°</strong><span>{t.stat2}</span></div><div><strong>24/7</strong><span>{t.stat3}</span></div></div>
      </section>

      <section className="section solutions-section" id="solutions">
        <div className="section-label"><span>{t.solutionsTag}</span><span className="label-rule"></span></div>
        <div className="section-heading"><h2>{t.solutionsTitle}</h2><p>{t.solutionsText}</p></div>
        <div className="solutions-grid">{t.categories.map((c,i)=>{const Icon=icons[i];return <motion.article className="solution-card" key={i} whileHover={{y:-7}} transition={{duration:.25}}>
          <div className="solution-image"><img src={solutionImages[i]} alt={c[0]}/><span className="solution-number">0{i+1}</span><span className="solution-icon"><Icon size={21}/></span></div>
          <div className="solution-info"><h3>{c[0]}</h3><p>{c[1]}</p><button onClick={()=>go('contact')} aria-label={c[0]}><ArrowUpRight size={20}/></button></div>
        </motion.article>})}</div>
      </section>

      <section className="sectors-section">
        <div className="section sectors-inner"><div className="section-label"><span>{t.sectorsTag}</span><span className="label-rule"></span></div><div className="sectors-grid">{t.sectors.map((s,i)=>{const Icon=sectorsIcons[i];return <div className="sector" key={s}><Icon size={22}/><span>{s}</span><ArrowUpRight size={15}/></div>})}</div></div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-label"><span>{t.workTag}</span><span className="label-rule"></span></div>
        <div className="section-heading"><h2>{t.workTitle}</h2><p>{t.workText}</p></div>
        <div className="work-grid">{projectImages.map((img,i)=><article className={`work-card work-${i+1}`} key={img}><img src={img} alt={t.projects[i]}/><div className="work-shade"></div><div className="work-caption"><span>0{i+1} / GLOBAL DATA</span><h3>{t.projects[i]}</h3></div><button onClick={()=>go('contact')} aria-label={t.projects[i]}><ArrowUpRight/></button></article>)}</div>
        <p className="portfolio-note">* Illustrative visuals — replace with verified GLOBAL DATA project photographs before publication.</p>
      </section>

      <section className="process-section">
        <div className="section process-inner"><div className="section-label"><span>{t.processTag}</span><span className="label-rule"></span></div><h2>{t.processTitle}</h2><div className="process-grid">{t.steps.map((s,i)=><div className="process-step" key={i}><span className="step-no">0{i+1}</span><div className="step-icon">{[<Lightbulb/>,<Settings2/>,<Wrench/>,<ShieldCheck/>][i]}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div></div>
      </section>

      <section className="cta-band"><div className="cta-glow"></div><div className="cta-content"><span className="eyebrow"><span className="eyebrow-line"></span>{t.ctaTag}</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><button className="btn-light" onClick={()=>go('contact')}>{t.ctaButton}<ArrowUpRight size={17}/></button></div><div className="cta-watermark">GD</div></section>

      <section className="section contact-section" id="contact">
        <div className="section-label"><span>{t.contactTag}</span><span className="label-rule"></span></div>
        <div className="contact-grid"><div className="contact-copy"><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="contact-details"><div className="contact-item"><span className="contact-icon"><Phone/></span><div><small>PHONE / WHATSAPP</small><a href="tel:+213552415627">+213 552 41 56 27</a><a href="tel:+213550896263">+213 550 89 62 63</a></div></div><div className="contact-item"><span className="contact-icon"><Mail/></span><div><small>EMAIL</small><a href="mailto:sanglobaldata@gmail.com">sanglobaldata@gmail.com</a></div></div><div className="contact-item"><span className="contact-icon"><MapPin/></span><div><small>{t.address.toUpperCase()}</small><span>Coopérative GB N°152, Lot 2 Royale,<br/>Commune de Kouba, Wilaya d'Alger</span><span className="secondary-location">Oran · +213 770 28 91 12</span></div></div></div>
        </div>
        <form className="contact-form" onSubmit={submit}><div className="form-row"><label>{t.name}<input name="name" value={form.name} onChange={update} placeholder={t.name} required/></label><label>{t.email}<input name="email" type="email" value={form.email} onChange={update} placeholder={t.email} required/></label></div><div className="form-row"><label>{t.phone}<input name="phone" value={form.phone} onChange={update} placeholder={t.phone}/></label><label>{t.subject}<select name="subject" value={form.subject} onChange={update}><option value="">—</option>{t.subjects.map(s=><option key={s}>{s}</option>)}</select></label></div><label>{t.message}<textarea name="message" value={form.message} onChange={update} placeholder={t.message} rows="5" required/></label><button className="btn-primary submit-btn" type="submit">{t.send}<Send size={17}/></button>{notice && <p className="form-notice"><CheckCircle2 size={16}/>{notice}</p>}</form></div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-top">
        <a className="brand footer-brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}>
          <span className="brand-mark">
            <span></span><span></span></span><span className="brand-name">GLOBAL<span>DATA</span><small>LED DISPLAY SOLUTIONS</small></span></a><p>{t.footer}</p><button className="back-top" onClick={()=>go('home')}>BACK TO TOP <ArrowUpRight size={16}/></button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GLOBAL DATA. {t.rights}</span>
            <div>
              <a href="mailto:sanglobaldata@gmail.com"><Mail size={16}/></a>
              <a href="https://www.facebook.com/share/1CdbGp87mi/" target="_blank" rel="noreferrer"><Facebook size={16}/></a>
              <a href="https://www.instagram.com/eurl_global_data?rpxt=MWpkeHRyMnlrbHRkbg==" target="_blank" rel="noreferrer"><Instagram size={16}/></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16}/></a></div>
              <span>DESIGNED FOR IMPACT<span className="red-dot"></span></span></div></footer>
  </div>);
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);