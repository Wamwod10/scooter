// Footer.jsx - 8 til bilan
import React, { useState, useEffect, useRef } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [year] = useState(() => new Date().getFullYear())
  const [language, setLanguage] = useState('uz')

  // 8 ta til - Home3 bilan bir xil
  const translations = {
    uz: {
      // Brand
      brandSub: "Electric · Fast · Free",
      statsCustomers: "MIJOZLAR",
      statsSatisfaction: "MAMNUNIYAT",
      statsRegion: "VILOYAT",
      statsExperience: "TAJRIBA",
      
      // Columns
      aboutTitle: "BIZ HAQIMIZDA",
      aboutText: "O'zbekiston bo'ylab eng sifatli elektr skooterlar va mototsikllarni yetkazib beruvchi kompaniya. Har bir mijozga individual yondashuv va kafolatli xizmat taqdim etamiz.",
      badge1: "ISO 9001",
      badge2: "Kafolat 2 yil",
      badge3: "24/7 Xizmat",
      badge4: "Bepul Yetkazib Berish",
      badge5: "Rasmiy Diler",
      
      linksTitle: "HAVOLALAR",
      home: "Bosh sahifa",
      products: "Mahsulotlar",
      promotions: "Aksiyalar",
      about: "Biz haqimizda",
      contacts: "Kontaktlar",
      blog: "Blog",
      
      catalogTitle: "KATALOG",
      motorcycles: "Mototsikllar",
      scooters: "Skuterlar",
      electric: "Elektro skuterlar",
      accessories: "Aksessuarlar",
      equipment: "Ekipirovka",
      spareParts: "Ehtiyot qismlar",
      
      contactTitle: "ALOQA",
      address: "Manzil",
      phone: "Telefon",
      email: "Email",
      workTime: "Ish vaqti",
      addressValue: "Toshkent, Chilonzor, Bunyodkor 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Du–Shan: 9:00–19:00",
      
      newsletterTitle: "OBUNA",
      newsletterText: "Yangiliklar, aksiyalar va maxsus takliflardan birinchi bo'lib xabardor bo'ling.",
      newsletterPlaceholder: "Email manzilingiz",
      newsletterButton: "OBUNA BO'LISH →",
      newsletterSuccess: "✅ Muvaffaqiyatli obuna bo'ldingiz!",
      
      paymentTitle: "Xavfsiz to'lov usullari",
      
      // Social
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      
      // Bottom
      copyright: "Barcha huquqlar himoyalangan.",
      privacy: "Maxfiylik",
      terms: "Shartlar",
      sitemap: "Sayt xaritasi",
      
      // Scroll top
      scrollTop: "TOP"
    },
    ru: {
      brandSub: "Электрический · Быстрый · Бесплатно",
      statsCustomers: "КЛИЕНТОВ",
      statsSatisfaction: "ДОВОЛЬНЫ",
      statsRegion: "РЕГИОН",
      statsExperience: "ОПЫТ",
      aboutTitle: "О НАС",
      aboutText: "Компания по поставке лучших электроскутеров и мотоциклов по всему Узбекистану. Предоставляем индивидуальный подход и гарантийное обслуживание каждому клиенту.",
      badge1: "ISO 9001",
      badge2: "Гарантия 2 года",
      badge3: "24/7 Сервис",
      badge4: "Бесплатная доставка",
      badge5: "Официальный дилер",
      linksTitle: "ССЫЛКИ",
      home: "Главная",
      products: "Товары",
      promotions: "Акции",
      about: "О нас",
      contacts: "Контакты",
      blog: "Блог",
      catalogTitle: "КАТАЛОГ",
      motorcycles: "Мотоциклы",
      scooters: "Скутеры",
      electric: "Электроскутеры",
      accessories: "Аксессуары",
      equipment: "Экипировка",
      spareParts: "Запчасти",
      contactTitle: "КОНТАКТЫ",
      address: "Адрес",
      phone: "Телефон",
      email: "Email",
      workTime: "Режим работы",
      addressValue: "Ташкент, Чиланзар, Бунедкор 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Пн–Сб: 9:00–19:00",
      newsletterTitle: "ПОДПИСКА",
      newsletterText: "Будьте первыми, кто узнает о новостях, акциях и специальных предложениях.",
      newsletterPlaceholder: "Ваш Email адрес",
      newsletterButton: "ПОДПИСАТЬСЯ →",
      newsletterSuccess: "✅ Вы успешно подписались!",
      paymentTitle: "Способы оплаты",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "Все права защищены.",
      privacy: "Конфиденциальность",
      terms: "Условия",
      sitemap: "Карта сайта",
      scrollTop: "ВВЕРХ"
    },
    en: {
      brandSub: "Electric · Fast · Free",
      statsCustomers: "CUSTOMERS",
      statsSatisfaction: "SATISFACTION",
      statsRegion: "REGION",
      statsExperience: "EXPERIENCE",
      aboutTitle: "ABOUT US",
      aboutText: "The company supplying the highest quality electric scooters and motorcycles throughout Uzbekistan. We provide an individual approach and guaranteed service to every customer.",
      badge1: "ISO 9001",
      badge2: "2 Year Warranty",
      badge3: "24/7 Service",
      badge4: "Free Delivery",
      badge5: "Official Dealer",
      linksTitle: "LINKS",
      home: "Home",
      products: "Products",
      promotions: "Promotions",
      about: "About Us",
      contacts: "Contacts",
      blog: "Blog",
      catalogTitle: "CATALOG",
      motorcycles: "Motorcycles",
      scooters: "Scooters",
      electric: "Electric Scooters",
      accessories: "Accessories",
      equipment: "Equipment",
      spareParts: "Spare Parts",
      contactTitle: "CONTACT",
      address: "Address",
      phone: "Phone",
      email: "Email",
      workTime: "Working Hours",
      addressValue: "Tashkent, Chilanzar, Bunyodkor 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Mon–Sat: 9:00–19:00",
      newsletterTitle: "NEWSLETTER",
      newsletterText: "Be the first to know about news, promotions and special offers.",
      newsletterPlaceholder: "Your email address",
      newsletterButton: "SUBSCRIBE →",
      newsletterSuccess: "✅ Successfully subscribed!",
      paymentTitle: "Payment Methods",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
      sitemap: "Sitemap",
      scrollTop: "TOP"
    },
    zh: {
      brandSub: "电动 · 快速 · 免费",
      statsCustomers: "客户",
      statsSatisfaction: "满意度",
      statsRegion: "地区",
      statsExperience: "经验",
      aboutTitle: "关于我们",
      aboutText: "乌兹别克斯坦全境供应最优质电动滑板车和摩托车的公司。我们为每位客户提供个性化服务和保修服务。",
      badge1: "ISO 9001",
      badge2: "2年保修",
      badge3: "24/7服务",
      badge4: "免费配送",
      badge5: "官方经销商",
      linksTitle: "链接",
      home: "首页",
      products: "产品",
      promotions: "促销",
      about: "关于我们",
      contacts: "联系方式",
      blog: "博客",
      catalogTitle: "目录",
      motorcycles: "摩托车",
      scooters: "踏板车",
      electric: "电动踏板车",
      accessories: "配件",
      equipment: "装备",
      spareParts: "备件",
      contactTitle: "联系方式",
      address: "地址",
      phone: "电话",
      email: "邮箱",
      workTime: "工作时间",
      addressValue: "塔什干, Chilanzar, Bunyodkor 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "周一至周六: 9:00–19:00",
      newsletterTitle: "订阅",
      newsletterText: "第一时间了解新闻、促销和特别优惠。",
      newsletterPlaceholder: "您的邮箱地址",
      newsletterButton: "订阅 →",
      newsletterSuccess: "✅ 订阅成功！",
      paymentTitle: "支付方式",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "版权所有。",
      privacy: "隐私政策",
      terms: "使用条款",
      sitemap: "网站地图",
      scrollTop: "顶部"
    },
    kk: {
      brandSub: "Электрлік · Жылдам · Тегін",
      statsCustomers: "КЛИЕНТТЕР",
      statsSatisfaction: "ҚАНАҒАТ",
      statsRegion: "ОБЛЫС",
      statsExperience: "ТӘЖІРИБЕ",
      aboutTitle: "БІЗ ТУРАЛЫ",
      aboutText: "Бүкіл Өзбекстан бойынша ең сапалы электр скутерлер мен мотоциклдерді жеткізуші компания. Әр клиентке жеке көзқарас және кепілдік қызмет көрсетеміз.",
      badge1: "ISO 9001",
      badge2: "2 жыл кепілдік",
      badge3: "24/7 Қызмет",
      badge4: "Тегін жеткізу",
      badge5: "Ресми дилер",
      linksTitle: "СІЛТЕМЕЛЕР",
      home: "Басты бет",
      products: "Өнімдер",
      promotions: "Акциялар",
      about: "Біз туралы",
      contacts: "Байланыс",
      blog: "Блог",
      catalogTitle: "КАТАЛОГ",
      motorcycles: "Мотоциклдер",
      scooters: "Скутерлер",
      electric: "Электр скутерлер",
      accessories: "Аксессуарлар",
      equipment: "Жабдықтар",
      spareParts: "Қосалқы бөлшектер",
      contactTitle: "БАЙЛАНЫС",
      address: "Мекенжай",
      phone: "Телефон",
      email: "Email",
      workTime: "Жұмыс уақыты",
      addressValue: "Ташкент, Шиланзар, Бүнядкор 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Дс–Сб: 9:00–19:00",
      newsletterTitle: "ЖАЗЫЛУ",
      newsletterText: "Жаңалықтар, акциялар және арнайы ұсыныстар туралы бірінші болып біліңіз.",
      newsletterPlaceholder: "Email мекенжайыңыз",
      newsletterButton: "ЖАЗЫЛУ →",
      newsletterSuccess: "✅ Сәтті жазылдыңыз!",
      paymentTitle: "Төлем әдістері",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "Барлық құқықтар қорғалған.",
      privacy: "Құпиялық",
      terms: "Шарттар",
      sitemap: "Сайт картасы",
      scrollTop: "ЖОҒАРЫ"
    },
    ky: {
      brandSub: "Электрдик · Тез · Бекер",
      statsCustomers: "КАРДАРЛАР",
      statsSatisfaction: "ЫРААЗЫЛЫК",
      statsRegion: "ОБЛУС",
      statsExperience: "ТАЖРЫЙБА",
      aboutTitle: "БИЗ ЖӨНҮНДӨ",
      aboutText: "Бүткүл Өзбекстан боюнча эң сапаттуу электр скутерлер менен мотоциклдерди жеткирүүчү компания. Ар бир кардарга жеке мамиле жана кепилдик кызмат көрсөтөбүз.",
      badge1: "ISO 9001",
      badge2: "2 жыл кепилдик",
      badge3: "24/7 Кызмат",
      badge4: "Бекер жеткирүү",
      badge5: "Расмий дилер",
      linksTitle: "ШИЛТЕМЕЛЕР",
      home: "Башкы бет",
      products: "Продукциялар",
      promotions: "Акциялар",
      about: "Биз жөнүндө",
      contacts: "Байланыш",
      blog: "Блог",
      catalogTitle: "КАТАЛОГ",
      motorcycles: "Мотоциклдер",
      scooters: "Скутерлер",
      electric: "Электр скутерлер",
      accessories: "Аксессуарлар",
      equipment: "Жабдыктар",
      spareParts: "Тетиктер",
      contactTitle: "БАЙЛАНЫШ",
      address: "Дарек",
      phone: "Телефон",
      email: "Email",
      workTime: "Иш убактысы",
      addressValue: "Ташкент, Чиланзар, Бүнядкор 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Дүй–Ишм: 9:00–19:00",
      newsletterTitle: "ЖАЗЫЛУУ",
      newsletterText: "Жаңылыктар, акциялар жана атайын сунуштар тууралуу биринчи болуп билиңиз.",
      newsletterPlaceholder: "Email дарегиңиз",
      newsletterButton: "ЖАЗЫЛУУ →",
      newsletterSuccess: "✅ Ийгиликтүү жазылдыңыз!",
      paymentTitle: "Төлөм ыкмалары",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "Бардык укуктар корголгон.",
      privacy: "Купуялык",
      terms: "Шарттар",
      sitemap: "Сайттын картасы",
      scrollTop: "ЖОГОРУ"
    },
    tg: {
      brandSub: "Барқӣ · Тез · Ройгон",
      statsCustomers: "МИЗОҶОН",
      statsSatisfaction: "ҚАНОАТМАНДӢ",
      statsRegion: "ВИЛОЯТ",
      statsExperience: "ТАҶРИБА",
      aboutTitle: "ДАР БОРАИ МО",
      aboutText: "Ширкати таъминкунандаи беҳтарин скутерҳои барқӣ ва мотосиклҳо дар саросари Ӯзбекистон. Мо ба ҳар як мизоҷ муносибати инфиродӣ ва хизмати кафолатӣ пешниҳод мекунем.",
      badge1: "ISO 9001",
      badge2: "Кафолати 2 сол",
      badge3: "Хизмати 24/7",
      badge4: "Расонидани ройгон",
      badge5: "Дилери расмӣ",
      linksTitle: "ИСТИНОДҲО",
      home: "Саҳифаи асосӣ",
      products: "Молҳо",
      promotions: "Акцияҳо",
      about: "Дар бораи мо",
      contacts: "Тамос",
      blog: "Блог",
      catalogTitle: "КАТАЛОГ",
      motorcycles: "Мотосиклҳо",
      scooters: "Скутерҳо",
      electric: "Скутерҳои барқӣ",
      accessories: "Акссесуарҳо",
      equipment: "Таҷҳизот",
      spareParts: "Қисмҳои эҳтиётӣ",
      contactTitle: "ТАМОС",
      address: "Суроға",
      phone: "Телефон",
      email: "Email",
      workTime: "Соатҳои корӣ",
      addressValue: "Тошканд, Чилонзор, Бунёдкор 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Ду–Шан: 9:00–19:00",
      newsletterTitle: "ОБУНА",
      newsletterText: "Аввалин шуда дар бораи навигариҳо, аксияҳо ва пешниҳодҳои махсус огоҳ шавед.",
      newsletterPlaceholder: "Суроғаи Email",
      newsletterButton: "ОБУНА ШАВЕД →",
      newsletterSuccess: "✅ Бомуваффақият обуна шудед!",
      paymentTitle: "Усулҳои пардохт",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
      privacy: "Махфият",
      terms: "Шартҳо",
      sitemap: "Харитаи сайт",
      scrollTop: "БОЛО"
    },
    tr: {
      brandSub: "Elektrik · Hızlı · Ücretsiz",
      statsCustomers: "MÜŞTERİ",
      statsSatisfaction: "MEMNUNİYET",
      statsRegion: "BÖLGE",
      statsExperience: "DENEYİM",
      aboutTitle: "HAKKIMIZDA",
      aboutText: "Özbekistan genelinde en kaliteli elektrikli scooter ve motosikletleri tedarik eden şirket. Her müşteriye bireysel yaklaşım ve garantili hizmet sunuyoruz.",
      badge1: "ISO 9001",
      badge2: "2 Yıl Garanti",
      badge3: "24/7 Hizmet",
      badge4: "Ücretsiz Teslimat",
      badge5: "Resmi Bayi",
      linksTitle: "BAĞLANTILAR",
      home: "Ana Sayfa",
      products: "Ürünler",
      promotions: "Kampanyalar",
      about: "Hakkımızda",
      contacts: "İletişim",
      blog: "Blog",
      catalogTitle: "KATALOG",
      motorcycles: "Motosikletler",
      scooters: "Scooterlar",
      electric: "Elektrikli Scooterlar",
      accessories: "Aksesuarlar",
      equipment: "Ekipmanlar",
      spareParts: "Yedek Parçalar",
      contactTitle: "İLETİŞİM",
      address: "Adres",
      phone: "Telefon",
      email: "E-posta",
      workTime: "Çalışma Saatleri",
      addressValue: "Taşkent, Chilanzar, Bunyodkor 123",
      phoneValue: "+998 (71) 123-45-67",
      emailValue: "info@skilmax.uz",
      workTimeValue: "Pzt–Cmt: 9:00–19:00",
      newsletterTitle: "BÜLTEN",
      newsletterText: "Haberler, kampanyalar ve özel tekliflerden ilk siz haberdar olun.",
      newsletterPlaceholder: "E-posta adresiniz",
      newsletterButton: "ABONE OL →",
      newsletterSuccess: "✅ Başarıyla abone oldunuz!",
      paymentTitle: "Ödeme Yöntemleri",
      facebook: "Facebook",
      instagram: "Instagram",
      telegram: "Telegram",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      copyright: "Tüm hakları saklıdır.",
      privacy: "Gizlilik",
      terms: "Koşullar",
      sitemap: "Site Haritası",
      scrollTop: "YUKARI"
    }
  }

  // Tilni localStorage dan olish va o'zgarishlarni kuzatish
  useEffect(() => {
    const savedLang = localStorage.getItem('site-language') || 'uz'
    setLanguage(savedLang)

    const handleLanguageChange = () => {
      const newLang = localStorage.getItem('site-language') || 'uz'
      setLanguage(newLang)
    }

    window.addEventListener('languageChanged', handleLanguageChange)
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange)
    }
  }, [])

  const t = translations[language] || translations.uz

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3500)
  }

  const quickLinks = [
    { name: t.home, url: '/', icon: '🏠' },
    { name: t.products, url: '/magazin', icon: '🛴' },
    { name: t.promotions, url: '/aksiyalar', icon: '🎉' },
    { name: t.about, url: '/biz-haqimizda', icon: 'ℹ️' },
    { name: t.contacts, url: '/kontaktlar', icon: '📞' },
    { name: t.blog, url: '/blog', icon: '📝' },
  ]

  const categories = [
    { name: t.motorcycles, icon: '🏍️' },
    { name: t.scooters, icon: '🛵' },
    { name: t.electric, icon: '⚡' },
    { name: t.accessories, icon: '🧤' },
    { name: t.equipment, icon: '👕' },
    { name: t.spareParts, icon: '🔧' },
  ]

  const contacts = [
    { icon: '📍', label: t.address, value: t.addressValue },
    { icon: '📞', label: t.phone, value: t.phoneValue },
    { icon: '✉️', label: t.email, value: t.emailValue },
    { icon: '🕐', label: t.workTime, value: t.workTimeValue },
  ]

  const socials = [
    { icon: '📘', name: t.facebook, color: '#1877f2', shadow: 'rgba(24,119,242,0.4)' },
    { icon: '📷', name: t.instagram, color: '#e4405f', shadow: 'rgba(228,64,95,0.4)' },
    { icon: '✈️', name: t.telegram, color: '#0088cc', shadow: 'rgba(0,136,204,0.4)' },
    { icon: '📺', name: t.youtube, color: '#ff0000', shadow: 'rgba(255,0,0,0.4)' },
    { icon: '🔗', name: t.linkedin, color: '#0077b5', shadow: 'rgba(0,119,181,0.4)' },
  ]

  const payments = ['Visa', 'Mastercard', 'Payme', 'Click', 'Uzcard', 'Humo']

  // CSS ni string ichida saqlash (o'zgarishsiz)
  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

:root {
  --red: #ff4444;
  --red2: #cc0000;
  --red3: #ff6644;
  --bg: #0a0a0a;
  --bg2: #0d0d0d;
  --bg3: #111111;
  --white: #ffffff;
  --gray: rgba(255,255,255,0.55);
  --gray2: rgba(255,255,255,0.08);
  --gray3: rgba(255,255,255,0.04);
}

/* ── FOOTER BASE ── */
.skm-footer {
  background: linear-gradient(180deg, #080808 0%, #050505 100%);
  position: relative;
  overflow: hidden;
  width: 100%;
  font-family: 'Rajdhani', sans-serif;
}

/* ── ANIMATED NOISE GRAIN ── */
.skm-footer::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.4;
  animation: grainShift 0.8s steps(2) infinite;
}
@keyframes grainShift {
  0%   { transform: translate(0,0); }
  25%  { transform: translate(-2px,2px); }
  50%  { transform: translate(2px,-2px); }
  75%  { transform: translate(-1px,1px); }
  100% { transform: translate(1px,-1px); }
}

/* ── TOP SCANNER LINE ── */
.skm-scanner {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #ff4444 20%, #ff8844 50%, #ff4444 80%, transparent 100%);
  z-index: 10;
  animation: scanMove 4s ease-in-out infinite;
  box-shadow: 0 0 20px 4px rgba(255,68,68,0.7), 0 0 60px 10px rgba(255,68,68,0.2);
}
@keyframes scanMove {
  0%   { transform: scaleX(0); transform-origin: left; opacity:0; }
  10%  { opacity:1; }
  50%  { transform: scaleX(1); transform-origin: left; }
  51%  { transform: scaleX(1); transform-origin: right; }
  90%  { opacity:1; }
  100% { transform: scaleX(0); transform-origin: right; opacity:0; }
}

/* ── AMBIENT GLOW ORBS ── */
.skm-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}
.skm-orb-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(255,68,68,0.12), transparent 70%);
  top: -100px; left: -100px;
  animation: orbFloat1 12s ease-in-out infinite;
}
.skm-orb-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(255,100,50,0.08), transparent 70%);
  bottom: -50px; right: -80px;
  animation: orbFloat2 15s ease-in-out infinite;
}
.skm-orb-3 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, rgba(200,30,30,0.07), transparent 70%);
  top: 50%; left: 50%; transform: translate(-50%,-50%);
  animation: orbFloat3 10s ease-in-out infinite;
}
@keyframes orbFloat1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(60px,40px) scale(1.1)} 66%{transform:translate(-30px,60px) scale(0.9)} }
@keyframes orbFloat2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-50px,-40px) scale(1.15)} }
@keyframes orbFloat3 { 0%,100%{transform:translate(-50%,-50%) scale(1)} 50%{transform:translate(-50%,-50%) scale(1.2) rotate(30deg)} }

/* ── GRID PATTERN ── */
.skm-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,68,68,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,68,68,0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 0;
  animation: gridPan 20s linear infinite;
}
@keyframes gridPan {
  0%   { background-position: 0 0; }
  100% { background-position: 40px 40px; }
}

/* ── PARTICLES ── */
.skm-particle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

/* ── SVG WAVE TOP ── */
.skm-wave-top {
  position: relative;
  z-index: 2;
  line-height: 0;
  margin-bottom: -2px;
}
.skm-wave-top svg { display: block; width: 100%; }

/* ── MAIN CONTAINER ── */
.skm-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 70px 40px 30px;
  position: relative;
  z-index: 3;
}

/* ── BRAND BAR ── */
.skm-brand-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 50px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  margin-bottom: 60px;
  flex-wrap: wrap;
  gap: 24px;
}

.skm-logo-wrap {
  display: flex;
  align-items: center;
  gap: 16px;
}

.skm-logo-icon-box {
  position: relative;
  width: 60px; height: 60px;
  display: flex; align-items: center; justify-content: center;
}
.skm-logo-hex {
  position: absolute;
  inset: 0;
  border: 2px solid rgba(255,68,68,0.5);
  border-radius: 16px;
  animation: hexSpin 8s linear infinite;
}
.skm-logo-hex-2 {
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(255,68,68,0.2);
  border-radius: 12px;
  animation: hexSpin 6s linear infinite reverse;
}
@keyframes hexSpin {
  0%   { transform: rotate(0deg); border-color: rgba(255,68,68,0.5); }
  50%  { border-color: rgba(255,136,68,0.8); box-shadow: 0 0 15px rgba(255,68,68,0.3); }
  100% { transform: rotate(360deg); border-color: rgba(255,68,68,0.5); }
}
.skm-logo-emoji {
  font-size: 28px;
  position: relative;
  z-index: 1;
  animation: iconBounce 3s ease-in-out infinite;
  filter: drop-shadow(0 0 8px rgba(255,68,68,0.6));
}
@keyframes iconBounce {
  0%,100% { transform: scale(1) rotate(-5deg); }
  50%  { transform: scale(1.15) rotate(5deg); }
}

.skm-logo-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 38px;
  letter-spacing: 4px;
  line-height: 1;
  position: relative;
}
.skm-logo-text span:first-child {
  color: #fff;
  text-shadow: 0 0 20px rgba(255,255,255,0.1);
}
.skm-logo-text .red-part {
  background: linear-gradient(135deg, #ff4444, #ff8844, #ff4444);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradFlow 3s ease infinite;
}
@keyframes gradFlow {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.skm-logo-sub {
  font-size: 10px;
  letter-spacing: 5px;
  color: rgba(255,68,68,0.7);
  text-transform: uppercase;
  margin-top: 2px;
  font-family: 'Rajdhani', sans-serif;
}

.skm-brand-stats {
  display: flex;
  gap: 32px;
}
.skm-brand-stat {
  text-align: center;
  position: relative;
}
.skm-brand-stat::before {
  content: '';
  position: absolute;
  left: -16px; top: 20%; bottom: 20%;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(255,68,68,0.4), transparent);
}
.skm-brand-stat:first-child::before { display: none; }
.skm-stat-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 32px;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #ff4444, #ff8844);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: countPulse 2s ease-in-out infinite;
}
@keyframes countPulse {
  0%,100% { filter: brightness(1); }
  50%  { filter: brightness(1.3); }
}
.skm-stat-lbl {
  font-size: 10px;
  letter-spacing: 3px;
  color: rgba(255,255,255,0.35);
  text-transform: uppercase;
}

/* ── GRID ── */
.skm-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.3fr 1.3fr;
  gap: 48px;
  margin-bottom: 60px;
}

/* ── COLUMN TITLE ── */
.skm-col-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 20px;
  letter-spacing: 3px;
  color: #fff;
  margin-bottom: 28px;
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}
.skm-col-title::after {
  content: '';
  position: absolute;
  bottom: -10px; left: 0;
  height: 2px;
  width: 30px;
  background: linear-gradient(90deg, #ff4444, #ff8844);
  border-radius: 2px;
  animation: titleExpand 3s ease-in-out infinite;
}
@keyframes titleExpand {
  0%,100% { width: 30px; box-shadow: 0 0 6px rgba(255,68,68,0.4); }
  50%  { width: 60px; box-shadow: 0 0 15px rgba(255,68,68,0.8); }
}
.skm-title-dot {
  width: 6px; height: 6px;
  background: var(--red);
  border-radius: 50%;
  flex-shrink: 0;
  animation: dotPulse 1.5s ease-in-out infinite;
}
@keyframes dotPulse {
  0%,100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,68,68,0.5); }
  50%  { transform: scale(1.3); box-shadow: 0 0 0 5px rgba(255,68,68,0); }
}

/* ── ABOUT COL ── */
.skm-about-text {
  color: rgba(255,255,255,0.5);
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 24px;
}

.skm-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}
.skm-badge {
  padding: 5px 14px;
  border-radius: 50px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  border: 1px solid;
  transition: all 0.3s;
  cursor: default;
}
.skm-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255,68,68,0.3);
}
.skm-badge-red  { color: #ff4444; border-color: rgba(255,68,68,0.3); background: rgba(255,68,68,0.08); }
.skm-badge-gray { color: rgba(255,255,255,0.5); border-color: rgba(255,255,255,0.1); background: rgba(255,255,255,0.04); }

/* ── LINKS ── */
.skm-link-list { list-style: none; padding: 0; margin: 0; }
.skm-link-item {
  margin-bottom: 4px;
}
.skm-link-item a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 10px;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
  position: relative;
  overflow: hidden;
}
.skm-link-item a::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 0;
  background: linear-gradient(90deg, rgba(255,68,68,0.15), transparent);
  transition: width 0.35s ease;
  border-radius: 10px;
}
.skm-link-item a:hover::before { width: 100%; }
.skm-link-item a:hover {
  color: #fff;
  transform: translateX(6px);
}
.skm-link-icon {
  font-size: 16px;
  transition: transform 0.3s;
  flex-shrink: 0;
}
.skm-link-item a:hover .skm-link-icon { transform: scale(1.2) rotate(-5deg); }
.skm-link-arrow {
  margin-left: auto;
  color: var(--red);
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s;
  font-size: 12px;
}
.skm-link-item a:hover .skm-link-arrow { opacity: 1; transform: translateX(0); }

/* ── CONTACT ── */
.skm-contact-list { list-style: none; padding: 0; margin: 0; }
.skm-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: all 0.3s ease;
}
.skm-contact-item:last-child { border-bottom: none; }
.skm-contact-item:hover { transform: translateX(5px); }
.skm-contact-icon-box {
  width: 36px; height: 36px;
  border-radius: 10px;
  background: rgba(255,68,68,0.08);
  border: 1px solid rgba(255,68,68,0.15);
  display: flex; align-items: center; justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
  transition: all 0.3s ease;
}
.skm-contact-item:hover .skm-contact-icon-box {
  background: rgba(255,68,68,0.2);
  border-color: rgba(255,68,68,0.4);
  box-shadow: 0 0 15px rgba(255,68,68,0.2);
  transform: scale(1.1);
}
.skm-contact-lbl {
  font-size: 10px;
  letter-spacing: 2px;
  color: rgba(255,68,68,0.6);
  text-transform: uppercase;
  display: block;
  margin-bottom: 2px;
}
.skm-contact-val {
  font-size: 13px;
  color: rgba(255,255,255,0.65);
  font-weight: 500;
}

/* ── NEWSLETTER ── */
.skm-nl-text {
  font-size: 13px;
  color: rgba(255,255,255,0.45);
  line-height: 1.7;
  margin-bottom: 20px;
}
.skm-input-wrap {
  position: relative;
  margin-bottom: 12px;
}
.skm-input-icon {
  position: absolute;
  left: 16px; top: 50%;
  transform: translateY(-50%);
  font-size: 15px;
  pointer-events: none;
  transition: all 0.3s;
}
.skm-nl-input {
  width: 100%;
  padding: 13px 16px 13px 44px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  color: #fff;
  font-size: 14px;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 500;
  transition: all 0.35s ease;
  outline: none;
}
.skm-nl-input:focus {
  border-color: rgba(255,68,68,0.5);
  background: rgba(255,68,68,0.05);
  box-shadow: 0 0 0 3px rgba(255,68,68,0.1), 0 0 25px rgba(255,68,68,0.15);
}
.skm-nl-input::placeholder { color: rgba(255,255,255,0.25); }

.skm-nl-btn {
  width: 100%;
  padding: 13px 20px;
  background: linear-gradient(135deg, #ff4444 0%, #cc2222 50%, #ff4444 100%);
  background-size: 200% auto;
  border: none;
  border-radius: 12px;
  color: #fff;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 18px;
  letter-spacing: 3px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
  position: relative;
  overflow: hidden;
}
.skm-nl-btn::before {
  content: '';
  position: absolute;
  top: -100%; left: -100%;
  width: 300%; height: 300%;
  background: linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%);
  transition: all 0.5s ease;
}
.skm-nl-btn:hover::before { top: 100%; left: 100%; }
.skm-nl-btn:hover {
  background-position: right center;
  box-shadow: 0 8px 30px rgba(255,68,68,0.5), 0 0 60px rgba(255,68,68,0.15);
  transform: translateY(-2px);
}
.skm-nl-btn:active { transform: translateY(0) scale(0.98); }

.skm-success {
  text-align: center;
  padding: 12px;
  background: rgba(34,204,68,0.1);
  border: 1px solid rgba(34,204,68,0.3);
  border-radius: 10px;
  color: #22cc44;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  margin-top: 12px;
  animation: successPop 0.4s cubic-bezier(0.4,0,0.2,1);
}
@keyframes successPop {
  0% { transform: scale(0.8); opacity: 0; }
  70% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}

/* ── PAYMENT ── */
.skm-pay-title {
  font-size: 11px;
  letter-spacing: 3px;
  color: rgba(255,255,255,0.3);
  text-transform: uppercase;
  margin: 20px 0 12px;
}
.skm-pay-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.skm-pay-chip {
  padding: 5px 11px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 8px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255,255,255,0.45);
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  cursor: default;
}
.skm-pay-chip:hover {
  background: rgba(255,68,68,0.12);
  border-color: rgba(255,68,68,0.3);
  color: #ff8844;
  transform: translateY(-2px);
}

/* ── DIVIDER ── */
.skm-divider {
  position: relative;
  height: 1px;
  background: rgba(255,255,255,0.06);
  margin: 0 0 40px;
  overflow: visible;
}
.skm-divider::after {
  content: '';
  position: absolute;
  top: -1px; left: 0;
  height: 3px;
  width: 80px;
  background: linear-gradient(90deg, #ff4444, #ff8844, transparent);
  border-radius: 2px;
  animation: dividerSlide 4s ease-in-out infinite;
}
@keyframes dividerSlide {
  0%   { left: 0%; opacity: 1; }
  45%  { left: calc(100% - 80px); opacity: 1; }
  50%  { opacity: 0; }
  51%  { left: 0%; opacity: 0; }
  55%  { opacity: 1; }
  100% { left: calc(100% - 80px); opacity: 0; }
}

/* ── SOCIAL BAR ── */
.skm-social-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 32px 0;
  position: relative;
}
.skm-social-bar::before,
.skm-social-bar::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,68,68,0.2));
}
.skm-social-bar::after { transform: scaleX(-1); }

.skm-social-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 50px;
  text-decoration: none;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
}
.skm-social-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--sc-color, #ff4444);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 0;
}
.skm-social-link:hover::before { opacity: 1; }
.skm-social-link:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 10px 30px var(--sc-shadow, rgba(255,68,68,0.4));
  border-color: var(--sc-color, #ff4444);
}
.skm-social-icon {
  font-size: 18px;
  position: relative;
  z-index: 1;
  transition: transform 0.3s;
}
.skm-social-link:hover .skm-social-icon { transform: scale(1.2) rotate(-8deg); }
.skm-social-name {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  color: rgba(255,255,255,0.55);
  position: relative;
  z-index: 1;
  transition: color 0.3s;
}
.skm-social-link:hover .skm-social-name { color: #fff; }

/* ── BOTTOM BAR ── */
.skm-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 0 10px;
  border-top: 1px solid rgba(255,255,255,0.05);
  flex-wrap: wrap;
  gap: 20px;
}
.skm-copyright {
  font-size: 13px;
  color: rgba(255,255,255,0.3);
  letter-spacing: 0.5px;
}
.skm-copyright span { color: rgba(255,68,68,0.7); }
.skm-bottom-links {
  display: flex;
  gap: 28px;
}
.skm-bottom-link {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  text-decoration: none;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
  transition: color 0.3s;
}
.skm-bottom-link::after {
  content: '';
  position: absolute;
  bottom: -3px; left: 0;
  width: 0; height: 1px;
  background: linear-gradient(90deg, #ff4444, #ff8844);
  transition: width 0.3s ease;
}
.skm-bottom-link:hover { color: #ff6644; }
.skm-bottom-link:hover::after { width: 100%; }

/* ── SCROLL TOP ── */
.skm-scroll-top {
  position: fixed;
  bottom: 30px; right: 30px;
  z-index: 999;
  width: 52px; height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff4444, #cc0000);
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  box-shadow: 0 6px 24px rgba(255,68,68,0.4);
  transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
  overflow: hidden;
}
.skm-scroll-top::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #ff6644, #ff4444);
  opacity: 0;
  transition: opacity 0.3s;
}
.skm-scroll-top:hover::before { opacity: 1; }
.skm-scroll-top:hover {
  transform: translateY(-5px) scale(1.08);
  box-shadow: 0 15px 40px rgba(255,68,68,0.6), 0 0 60px rgba(255,68,68,0.2);
}
.skm-scroll-top svg {
  width: 20px; height: 20px;
  stroke: #fff; stroke-width: 2.5;
  fill: none;
  position: relative;
  z-index: 1;
  animation: arrowBounce 1.5s ease-in-out infinite;
}
@keyframes arrowBounce {
  0%,100% { transform: translateY(0); }
  50%  { transform: translateY(-3px); }
}
.skm-scroll-label {
  font-size: 8px;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.7);
  text-transform: uppercase;
  position: relative;
  z-index: 1;
}

/* ── RESPONSIVE ── */
@media (max-width: 1100px) {
  .skm-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 768px) {
  .skm-container { padding: 50px 20px 20px; }
  .skm-brand-bar { flex-direction: column; align-items: flex-start; }
  .skm-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
  .skm-bottom { flex-direction: column; text-align: center; }
  .skm-bottom-links { justify-content: center; flex-wrap: wrap; gap: 16px; }
  .skm-social-bar::before, .skm-social-bar::after { display: none; }
}
@media (max-width: 500px) {
  .skm-grid { grid-template-columns: 1fr; }
  .skm-brand-stats { gap: 20px; }
  .skm-stat-num { font-size: 26px; }
  .skm-scroll-top { bottom: 20px; right: 20px; }
}
`

  // PARTICLES
  const PARTICLES = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    w: `${2 + Math.random() * 4}px`,
    dur: `${7 + Math.random() * 10}s`,
    delay: `${Math.random() * 6}s`,
    r: Math.random() > 0.5 ? '#ff4444' : '#ff8844',
    opacity: 0.3 + Math.random() * 0.5,
  }))

  function ParticlesComponent() {
    return (
      <>
        {PARTICLES.map(p => (
          <div
            key={p.id}
            className="skm-particle"
            style={{
              top: p.top, left: p.left,
              width: p.w, height: p.w,
              background: `radial-gradient(circle, ${p.r}, transparent)`,
              animation: `particleRise ${p.dur} ${p.delay} ease-in-out infinite`,
            }}
          />
        ))}
        <style>{`
          @keyframes particleRise {
            0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
            15%  { opacity: ${0.6}; }
            50%  { transform: translateY(-120px) translateX(20px) scale(1.5); }
            85%  { opacity: ${0.2}; }
            100% { transform: translateY(-250px) translateX(40px) scale(0.5); opacity: 0; }
          }
        `}</style>
      </>
    )
  }

  // ANIMATED COUNTER
  function Counter({ to, suffix = '' }) {
    const [val, setVal] = useState(0)
    const [started, setStarted] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.5 })
      if (ref.current) obs.observe(ref.current)
      return () => obs.disconnect()
    }, [])

    useEffect(() => {
      if (!started) return
      let start = 0
      const step = Math.ceil(to / 50)
      const timer = setInterval(() => {
        start += step
        if (start >= to) { setVal(to); clearInterval(timer) }
        else setVal(start)
      }, 30)
      return () => clearInterval(timer)
    }, [started, to])

    return <span ref={ref}>{val}{suffix}</span>
  }

  return (
    <footer className="skm-footer">
      <style>{CSS}</style>

      <div className="skm-grid-bg" />
      <div className="skm-orb skm-orb-1" />
      <div className="skm-orb skm-orb-2" />
      <div className="skm-orb skm-orb-3" />
      <ParticlesComponent />
      <div className="skm-scanner" />

      <div className="skm-wave-top">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: 60 }}>
          <defs>
            <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,68,68,0)" />
              <stop offset="30%" stopColor="rgba(255,68,68,0.06)" />
              <stop offset="70%" stopColor="rgba(255,136,68,0.06)" />
              <stop offset="100%" stopColor="rgba(255,68,68,0)" />
            </linearGradient>
          </defs>
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,0 L0,0 Z" fill="url(#waveGrad)" />
          <path d="M0,40 C360,20 720,55 1080,20 C1260,8 1380,38 1440,40 L1440,0 L0,0 Z" fill="rgba(255,68,68,0.03)" />
        </svg>
      </div>

      <div className="skm-container">
        <div className="skm-brand-bar">
          <div className="skm-logo-wrap">
            <div className="skm-logo-icon-box">
              <div className="skm-logo-hex" />
              <div className="skm-logo-hex-2" />
              <span className="skm-logo-emoji">🏍️</span>
            </div>
            <div>
              <div className="skm-logo-text">
                <span>SKIL</span><span className="red-part">MAX</span>
              </div>
              <div className="skm-logo-sub">{t.brandSub}</div>
            </div>
          </div>

          <div className="skm-brand-stats">
            {[
              { to: 5000, suffix: '+', label: t.statsCustomers },
              { to: 98, suffix: '%', label: t.statsSatisfaction },
              { to: 12, suffix: '+', label: t.statsRegion },
              { to: 7, suffix: ' YIL', label: t.statsExperience },
            ].map(s => (
              <div className="skm-brand-stat" key={s.label}>
                <div className="skm-stat-num"><Counter to={s.to} suffix={s.suffix} /></div>
                <div className="skm-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="skm-grid">
          {/* Col 1 — About */}
          <div>
            <div className="skm-col-title"><span className="skm-title-dot" />{t.aboutTitle}</div>
            <p className="skm-about-text">{t.aboutText}</p>
            <div className="skm-badge-row">
              {[t.badge1, t.badge2, t.badge3].map(b => (
                <span className="skm-badge skm-badge-red" key={b}>{b}</span>
              ))}
              {[t.badge4, t.badge5].map(b => (
                <span className="skm-badge skm-badge-gray" key={b}>{b}</span>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <div className="skm-col-title"><span className="skm-title-dot" />{t.linksTitle}</div>
            <ul className="skm-link-list">
              {quickLinks.map(l => (
                <li className="skm-link-item" key={l.name}>
                  <a href={l.url}>
                    <span className="skm-link-icon">{l.icon}</span>
                    {l.name}
                    <span className="skm-link-arrow">›</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Categories */}
          <div>
            <div className="skm-col-title"><span className="skm-title-dot" />{t.catalogTitle}</div>
            <ul className="skm-link-list">
              {categories.map(c => (
                <li className="skm-link-item" key={c.name}>
                  <a href="/magazin">
                    <span className="skm-link-icon">{c.icon}</span>
                    {c.name}
                    <span className="skm-link-arrow">›</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <div className="skm-col-title"><span className="skm-title-dot" />{t.contactTitle}</div>
            <ul className="skm-contact-list">
              {contacts.map(c => (
                <li className="skm-contact-item" key={c.label}>
                  <div className="skm-contact-icon-box">{c.icon}</div>
                  <div>
                    <span className="skm-contact-lbl">{c.label}</span>
                    <span className="skm-contact-val">{c.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 — Newsletter */}
          <div>
            <div className="skm-col-title"><span className="skm-title-dot" />{t.newsletterTitle}</div>
            <p className="skm-nl-text">{t.newsletterText}</p>
            <form onSubmit={handleSubmit}>
              <div className="skm-input-wrap">
                <span className="skm-input-icon">✉️</span>
                <input
                  className="skm-nl-input"
                  type="email"
                  placeholder={t.newsletterPlaceholder}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="skm-nl-btn">{t.newsletterButton}</button>
            </form>
            {submitted && <div className="skm-success">✅ {t.newsletterSuccess}</div>}

            <div className="skm-pay-title">{t.paymentTitle}</div>
            <div className="skm-pay-row">
              {payments.map(p => <span className="skm-pay-chip" key={p}>{p}</span>)}
            </div>
          </div>
        </div>

        <div className="skm-divider" />

        <div className="skm-social-bar">
          {socials.map(s => (
            <a
              key={s.name}
              href="#"
              className="skm-social-link"
              style={{ '--sc-color': s.color, '--sc-shadow': s.shadow }}
            >
              <span className="skm-social-icon">{s.icon}</span>
              <span className="skm-social-name">{s.name}</span>
            </a>
          ))}
        </div>

        <div className="skm-bottom">
          <p className="skm-copyright">
            © {year} <span>Skilmax</span>. {t.copyright}
          </p>
          <div className="skm-bottom-links">
            {[t.privacy, t.terms, t.sitemap].map(l => (
              <a key={l} href="#" className="skm-bottom-link">{l}</a>
            ))}
          </div>
        </div>
      </div>

      <button
        className="skm-scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yuqoriga"
      >
        <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15" /></svg>
        <span className="skm-scroll-label">{t.scrollTop}</span>
      </button>
    </footer>
  )
}

export default Footer