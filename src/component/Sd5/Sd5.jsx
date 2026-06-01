// Bizhaqimizda.jsx - 8 til bilan
import React, { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'
import './Sd5.css'

const Bizhaqimizda = () => {
  const [activeTab, setActiveTab] = useState('mission')
  const [hoveredCard, setHoveredCard] = useState(null)
  const [language, setLanguage] = useState('uz')

  // 8 ta til
  const translations = {
    uz: {
      // Hero
      heroBadge: "✦ BIZ KIMIZ? ✦",
      heroTitle: "Biz",
      heroTitleHighlight: "Haqimizda",
      heroDescription: "Skilmax - O'zbekistondagi eng yirik moto va skuter yetkazib beruvchi kompaniya",
      
      // Stats
      customers: "Mijozlar",
      satisfaction: "Mamnuniyat",
      regions: "Viloyatlar",
      partners: "Hamkorlar",
      support: "Support",
      experience: "Yillik tajriba",
      
      // Mission/Vision/Values
      mission: "Missiyamiz",
      vision: "Vizyonimiz",
      values: "Qadriyatlarimiz",
      missionText: "Har bir mijozga eng sifatli, ishonchli va zamonaviy moto va skuterlarni taqdim etish. Biz mijozlarimizning ehtiyojlarini birinchi o'ringa qo'yamiz va ularga eng yaxshi xizmat ko'rsatishga intilamiz.",
      visionText: "O'zbekistondagi eng yirik va eng ishonchli moto va skuter yetkazib beruvchi kompaniyaga aylanish. Xalqaro miqyosda tan olinadigan brend bo'lish va yangi texnologiyalarni joriy etish.",
      valuesText: "Bizning Qadriyatlarimiz",
      trust: "Ishonchlilik",
      speed: "Tezkorlik",
      quality: "Sifat",
      respect: "Hurmat",
      innovation: "Innovatsiya",
      goal: "Maqsadga intilish",
      customerSatisfaction: "Mijoz mamnuniyati",
      technicalSupport: "Texnik yordam",
      leader: "Lider bo'lish",
      international: "Xalqaro daraja",
      innov: "Innovatsiya",
      
      // Achievements
      achievements: "Bizning",
      achievementsHighlight: "Yutuqlarimiz",
      achievementsSubtitle: "9 yillik muvaffaqiyatli yo'limiz",
      founded: "Kompaniya asos solindi",
      foundedDesc: "Kichik ofisdan boshlangan yo'l",
      firstPartner: "Birinchi hamkorlik",
      firstPartnerDesc: "UzAuto Motors bilan hamkorlik",
      expanded: "Xizmatlar kengaytirildi",
      expandedDesc: "12 ta viloyatga yetkazib berish",
      thousandCustomers: "1000+ mijoz",
      thousandCustomersDesc: "Mijozlar soni 1000 dan oshdi",
      internationalPartner: "Xalqaro hamkorlik",
      internationalPartnerDesc: "Xorijiy kompaniyalar bilan hamkorlik",
      fiveThousandCustomers: "5000+ mijoz",
      fiveThousandCustomersDesc: "Eng yirik yetkazib beruvchi kompaniya",
      
      // Team
      teamTitle: "Bizning",
      teamHighlight: "Jamoa",
      teamSubtitle: "Professional va malakali mutaxassislar",
      ceo: "CEO & Founder",
      marketingDir: "Marketing Direktori",
      techDir: "Texnik Direktor",
      customerDept: "Mijozlar bo'limi",
      logisticsDept: "Logistika bo'limi",
      hrDept: "HR bo'limi",
      experienceLabel: "tajriba",
      
      // Reviews
      reviewsTitle: "Mijozlar",
      reviewsHighlight: "Fikrlari",
      reviewsSubtitle: "Biz haqimizda ular nim deyishadi",
      
      // Why Choose Us
      whyTitle: "Nega",
      whyHighlight: "Biz?",
      whySubtitle: "Bizni tanlashning 8 ta sababi",
      mostReliable: "Eng ishonchli",
      mostReliableDesc: "5000+ mijoz ishonchini qozongan",
      fastDelivery: "Tezkor yetkazib berish",
      fastDeliveryDesc: "1-4 kun ichida yetkazib berish",
      bestPrices: "Eng past narxlar",
      bestPricesDesc: "To'g'ridan-to'g'ri ishlab chiqaruvchilardan",
      support247: "24/7 Support",
      support247Desc: "Istalgan vaqtda texnik yordam",
      wideRange: "Keng assortiment",
      wideRangeDesc: "100+ turdagi mahsulotlar",
      securePayment: "Xavfsiz to'lov",
      securePaymentDesc: "SSL sertifikati bilan himoyalangan",
      highSatisfaction: "98% mamnuniyat",
      highSatisfactionDesc: "Mijozlarimizning 98% mamnun",
      manyPartners: "100+ hamkorlar",
      manyPartnersDesc: "Yirik kompaniyalar bilan hamkorlik",
      
      // CTA
      ctaTitle: "Skilmax bilan hamkorlik qiling!",
      ctaDesc: "Eng yaxshi shartlar va sifatli xizmatlar sizni kutmoqda",
      ctaButton: "Bog'lanish",
      
      // Scroll
      scroll: "Scroll"
    },
    ru: {
      heroBadge: "✦ КТО МЫ? ✦",
      heroTitle: "О",
      heroTitleHighlight: "нас",
      heroDescription: "Skilmax - крупнейшая компания по поставке мотоциклов и скутеров в Узбекистане",
      customers: "Клиентов",
      satisfaction: "Довольны",
      regions: "Регионов",
      partners: "Партнеров",
      support: "Поддержка",
      experience: "Лет опыта",
      mission: "Миссия",
      vision: "Видение",
      values: "Ценности",
      missionText: "Предоставлять каждому клиенту самые качественные, надежные и современные мотоциклы и скутеры. Мы ставим потребности наших клиентов на первое место и стремимся предоставить им наилучшее обслуживание.",
      visionText: "Стать крупнейшей и самой надежной компанией по поставке мотоциклов и скутеров в Узбекистане. Стать брендом, признанным на международном уровне, и внедрять новые технологии.",
      valuesText: "Наши ценности",
      trust: "Надежность",
      speed: "Скорость",
      quality: "Качество",
      respect: "Уважение",
      innovation: "Инновации",
      goal: "Целеустремленность",
      customerSatisfaction: "Довольны клиенты",
      technicalSupport: "Техподдержка",
      leader: "Быть лидером",
      international: "Международный уровень",
      innov: "Инновации",
      achievements: "Наши",
      achievementsHighlight: "достижения",
      achievementsSubtitle: "Наш 9-летний успешный путь",
      founded: "Компания основана",
      foundedDesc: "Путь начался с небольшого офиса",
      firstPartner: "Первое партнерство",
      firstPartnerDesc: "Сотрудничество с UzAuto Motors",
      expanded: "Услуги расширены",
      expandedDesc: "Доставка в 12 регионов",
      thousandCustomers: "1000+ клиентов",
      thousandCustomersDesc: "Количество клиентов превысило 1000",
      internationalPartner: "Международное партнерство",
      internationalPartnerDesc: "Сотрудничество с зарубежными компаниями",
      fiveThousandCustomers: "5000+ клиентов",
      fiveThousandCustomersDesc: "Крупнейшая компания-поставщик",
      teamTitle: "Наша",
      teamHighlight: "команда",
      teamSubtitle: "Профессионалы и квалифицированные специалисты",
      ceo: "CEO & Основатель",
      marketingDir: "Директор по маркетингу",
      techDir: "Технический директор",
      customerDept: "Отдел клиентов",
      logisticsDept: "Отдел логистики",
      hrDept: "Отдел HR",
      experienceLabel: "опыта",
      reviewsTitle: "Отзывы",
      reviewsHighlight: "клиентов",
      reviewsSubtitle: "Что они говорят о нас",
      whyTitle: "Почему",
      whyHighlight: "мы?",
      whySubtitle: "8 причин выбрать нас",
      mostReliable: "Самый надежный",
      mostReliableDesc: "Завоевали доверие 5000+ клиентов",
      fastDelivery: "Быстрая доставка",
      fastDeliveryDesc: "Доставка за 1-4 дня",
      bestPrices: "Лучшие цены",
      bestPricesDesc: "Напрямую от производителей",
      support247: "Круглосуточная поддержка",
      support247Desc: "Техподдержка в любое время",
      wideRange: "Широкий ассортимент",
      wideRangeDesc: "100+ видов товаров",
      securePayment: "Безопасная оплата",
      securePaymentDesc: "Защищено SSL сертификатом",
      highSatisfaction: "98% довольны",
      highSatisfactionDesc: "98% наших клиентов довольны",
      manyPartners: "100+ партнеров",
      manyPartnersDesc: "Сотрудничество с крупными компаниями",
      ctaTitle: "Сотрудничайте со Skilmax!",
      ctaDesc: "Лучшие условия и качественные услуги ждут вас",
      ctaButton: "Связаться",
      scroll: "Листайте"
    },
    en: {
      heroBadge: "✦ WHO ARE WE? ✦",
      heroTitle: "About",
      heroTitleHighlight: "Us",
      heroDescription: "Skilmax - the largest motorcycle and scooter supply company in Uzbekistan",
      customers: "Customers",
      satisfaction: "Satisfaction",
      regions: "Regions",
      partners: "Partners",
      support: "Support",
      experience: "Years exp",
      mission: "Mission",
      vision: "Vision",
      values: "Values",
      missionText: "To provide every customer with the highest quality, most reliable and modern motorcycles and scooters. We put our customers' needs first and strive to provide them with the best service.",
      visionText: "To become the largest and most reliable motorcycle and scooter supply company in Uzbekistan. To become an internationally recognized brand and introduce new technologies.",
      valuesText: "Our Values",
      trust: "Reliability",
      speed: "Speed",
      quality: "Quality",
      respect: "Respect",
      innovation: "Innovation",
      goal: "Goal-oriented",
      customerSatisfaction: "Customer satisfaction",
      technicalSupport: "Technical support",
      leader: "Be a leader",
      international: "International level",
      innov: "Innovation",
      achievements: "Our",
      achievementsHighlight: "Achievements",
      achievementsSubtitle: "Our 9-year successful journey",
      founded: "Company founded",
      foundedDesc: "Started from a small office",
      firstPartner: "First partnership",
      firstPartnerDesc: "Partnership with UzAuto Motors",
      expanded: "Services expanded",
      expandedDesc: "Delivery to 12 regions",
      thousandCustomers: "1000+ customers",
      thousandCustomersDesc: "Customer count exceeded 1000",
      internationalPartner: "International partnership",
      internationalPartnerDesc: "Partnership with foreign companies",
      fiveThousandCustomers: "5000+ customers",
      fiveThousandCustomersDesc: "Largest supplier company",
      teamTitle: "Our",
      teamHighlight: "Team",
      teamSubtitle: "Professional and qualified specialists",
      ceo: "CEO & Founder",
      marketingDir: "Marketing Director",
      techDir: "Technical Director",
      customerDept: "Customer Department",
      logisticsDept: "Logistics Department",
      hrDept: "HR Department",
      experienceLabel: "exp",
      reviewsTitle: "Customer",
      reviewsHighlight: "Reviews",
      reviewsSubtitle: "What they say about us",
      whyTitle: "Why",
      whyHighlight: "Us?",
      whySubtitle: "8 reasons to choose us",
      mostReliable: "Most reliable",
      mostReliableDesc: "Won trust of 5000+ customers",
      fastDelivery: "Fast delivery",
      fastDeliveryDesc: "Delivery in 1-4 days",
      bestPrices: "Best prices",
      bestPricesDesc: "Directly from manufacturers",
      support247: "24/7 Support",
      support247Desc: "Technical support anytime",
      wideRange: "Wide range",
      wideRangeDesc: "100+ types of products",
      securePayment: "Secure payment",
      securePaymentDesc: "Protected by SSL certificate",
      highSatisfaction: "98% satisfied",
      highSatisfactionDesc: "98% of our customers satisfied",
      manyPartners: "100+ partners",
      manyPartnersDesc: "Partnership with major companies",
      ctaTitle: "Cooperate with Skilmax!",
      ctaDesc: "Best conditions and quality services await you",
      ctaButton: "Contact",
      scroll: "Scroll"
    },
    zh: {
      heroBadge: "✦ 我们是谁？ ✦",
      heroTitle: "关于",
      heroTitleHighlight: "我们",
      heroDescription: "Skilmax - 乌兹别克斯坦最大的摩托车和踏板车供应公司",
      customers: "客户",
      satisfaction: "满意度",
      regions: "地区",
      partners: "合作伙伴",
      support: "支持",
      experience: "年经验",
      mission: "使命",
      vision: "愿景",
      values: "价值观",
      missionText: "为每位客户提供最优质、最可靠、最现代的摩托车和踏板车。我们把客户的需求放在首位，努力为他们提供最好的服务。",
      visionText: "成为乌兹别克斯坦最大、最可靠的摩托车和踏板车供应公司。成为国际公认的品牌并引入新技术。",
      valuesText: "我们的价值观",
      trust: "可靠",
      speed: "快速",
      quality: "品质",
      respect: "尊重",
      innovation: "创新",
      goal: "目标导向",
      customerSatisfaction: "客户满意度",
      technicalSupport: "技术支持",
      leader: "成为领导者",
      international: "国际水平",
      innov: "创新",
      achievements: "我们的",
      achievementsHighlight: "成就",
      achievementsSubtitle: "我们9年的成功历程",
      founded: "公司成立",
      foundedDesc: "从小办公室开始",
      firstPartner: "首次合作",
      firstPartnerDesc: "与UzAuto Motors合作",
      expanded: "服务扩展",
      expandedDesc: "配送到12个地区",
      thousandCustomers: "1000+客户",
      thousandCustomersDesc: "客户数超过1000",
      internationalPartner: "国际合作",
      internationalPartnerDesc: "与外国公司合作",
      fiveThousandCustomers: "5000+客户",
      fiveThousandCustomersDesc: "最大的供应商公司",
      teamTitle: "我们的",
      teamHighlight: "团队",
      teamSubtitle: "专业合格的专业人员",
      ceo: "CEO & 创始人",
      marketingDir: "市场总监",
      techDir: "技术总监",
      customerDept: "客户部",
      logisticsDept: "物流部",
      hrDept: "人力资源部",
      experienceLabel: "经验",
      reviewsTitle: "客户",
      reviewsHighlight: "评价",
      reviewsSubtitle: "他们对我们评价",
      whyTitle: "为什么选择",
      whyHighlight: "我们？",
      whySubtitle: "选择我们的8个理由",
      mostReliable: "最可靠",
      mostReliableDesc: "赢得5000+客户信任",
      fastDelivery: "快速配送",
      fastDeliveryDesc: "1-4天内送达",
      bestPrices: "最优价格",
      bestPricesDesc: "直接从制造商",
      support247: "24/7支持",
      support247Desc: "随时技术支持",
      wideRange: "种类丰富",
      wideRangeDesc: "100+种产品",
      securePayment: "安全支付",
      securePaymentDesc: "SSL证书保护",
      highSatisfaction: "98%满意",
      highSatisfactionDesc: "98%客户满意",
      manyPartners: "100+合作伙伴",
      manyPartnersDesc: "与大型公司合作",
      ctaTitle: "与Skilmax合作！",
      ctaDesc: "最佳条件和优质服务等着您",
      ctaButton: "联系",
      scroll: "滚动"
    },
    kk: {
      heroBadge: "✦ БІЗ КІМБІЗ? ✦",
      heroTitle: "Біз",
      heroTitleHighlight: "туралы",
      heroDescription: "Skilmax - Өзбекстандағы мотоциклдер мен скутерлерді жеткізудің ең ірі компаниясы",
      customers: "Клиенттер",
      satisfaction: "Қанағат",
      regions: "Облыстар",
      partners: "Серіктестер",
      support: "Қолдау",
      experience: "Жыл тәжірибе",
      mission: "Миссия",
      vision: "Көзқарас",
      values: "Құндылықтар",
      missionText: "Әр клиентке ең сапалы, сенімді және заманауи мотоциклдер мен скутерлерді ұсыну. Біз клиенттеріміздің қажеттіліктерін бірінші орынға қоямыз және оларға ең жақсы қызмет көрсетуге тырысамыз.",
      visionText: "Өзбекстандағы мотоциклдер мен скутерлерді жеткізудің ең ірі және сенімді компаниясына айналу. Халықаралық деңгейде танылатын бренд болу және жаңа технологияларды енгізу.",
      valuesText: "Біздің құндылықтарымыз",
      trust: "Сенімділік",
      speed: "Жылдамдық",
      quality: "Сапа",
      respect: "Құрмет",
      innovation: "Инновация",
      goal: "Мақсатқа ұмтылу",
      customerSatisfaction: "Клиент қанағаттануы",
      technicalSupport: "Техникалық қолдау",
      leader: "Көшбасшы болу",
      international: "Халықаралық деңгей",
      innov: "Инновация",
      achievements: "Біздің",
      achievementsHighlight: "жетістіктеріміз",
      achievementsSubtitle: "9 жылдық табысты жолымыз",
      founded: "Компания құрылды",
      foundedDesc: "Кішкентай кеңседен басталған жол",
      firstPartner: "Бірінші серіктестік",
      firstPartnerDesc: "UzAuto Motors-пен серіктестік",
      expanded: "Қызметтер кеңейтілді",
      expandedDesc: "12 облысқа жеткізу",
      thousandCustomers: "1000+ клиент",
      thousandCustomersDesc: "Клиенттер саны 1000-нан асты",
      internationalPartner: "Халықаралық серіктестік",
      internationalPartnerDesc: "Шетелдік компаниялармен серіктестік",
      fiveThousandCustomers: "5000+ клиент",
      fiveThousandCustomersDesc: "Ең ірі жеткізуші компания",
      teamTitle: "Біздің",
      teamHighlight: "команда",
      teamSubtitle: "Кәсіби және білікті мамандар",
      ceo: "CEO & Негізін қалаушы",
      marketingDir: "Маркетинг директоры",
      techDir: "Техникалық директор",
      customerDept: "Клиенттер бөлімі",
      logisticsDept: "Логистика бөлімі",
      hrDept: "HR бөлімі",
      experienceLabel: "тәжірибе",
      reviewsTitle: "Клиенттер",
      reviewsHighlight: "пікірлері",
      reviewsSubtitle: "Олар біз туралы не дейді",
      whyTitle: "Неге",
      whyHighlight: "біз?",
      whySubtitle: "Бізді таңдаудың 8 себебі",
      mostReliable: "Ең сенімді",
      mostReliableDesc: "5000+ клиент сеніміне ие болды",
      fastDelivery: "Жылдам жеткізу",
      fastDeliveryDesc: "1-4 күн ішінде жеткізу",
      bestPrices: "Ең төмен бағалар",
      bestPricesDesc: "Тікелей өндірушілерден",
      support247: "24/7 Қолдау",
      support247Desc: "Кез келген уақытта техникалық қолдау",
      wideRange: "Кең ассортимент",
      wideRangeDesc: "100+ түрлі өнімдер",
      securePayment: "Қауіпсіз төлем",
      securePaymentDesc: "SSL сертификатымен қорғалған",
      highSatisfaction: "98% қанағат",
      highSatisfactionDesc: "Клиенттеріміздің 98% қанағат",
      manyPartners: "100+ серіктестер",
      manyPartnersDesc: "Ірі компаниялармен серіктестік",
      ctaTitle: "Skilmax-пен серіктесіңіз!",
      ctaDesc: "Ең жақсы шарттар мен сапалы қызметтер сізді күтеді",
      ctaButton: "Байланысу",
      scroll: "Айналдыру"
    },
    ky: {
      heroBadge: "✦ БИЗ КИМБИЗ? ✦",
      heroTitle: "Биз",
      heroTitleHighlight: "жөнүндө",
      heroDescription: "Skilmax - Өзбекстандагы мотоциклдер мен скутерлерди жеткирүү боюнча эң ири компания",
      customers: "Кардарлар",
      satisfaction: "Ыраазычылык",
      regions: "Облустар",
      partners: "Өнөктөштөр",
      support: "Колдоо",
      experience: "Жыл тажрыйба",
      mission: "Миссия",
      vision: "Көрөгөч",
      values: "Баалуулуктар",
      missionText: "Ар бир кардарга эң сапаттуу, ишенимдүү жана заманбап мотоциклдер менен скутерлерди сунуштоо. Биз кардарларыбыздын муктаждыктарын биринчи орунга коёбуз жана аларга мыкты кызмат көрсөтүүгө умтулабыз.",
      visionText: "Өзбекстандагы мотоциклдер менен скутерлерди жеткирүү боюнча эң ири жана ишенимдүү компанияга айлануу. Эл аралык деңгээлде таанылуучу бренд болуу жана жаңы технологияларды киргизүү.",
      valuesText: "Биздин баалуулуктарыбыз",
      trust: "Ишенимдүүлүк",
      speed: "Тездик",
      quality: "Сапат",
      respect: "Урмат",
      innovation: "Инновация",
      goal: "Максатка умтулуу",
      customerSatisfaction: "Кардарлардын канааттануусу",
      technicalSupport: "Техникалык колдоо",
      leader: "Лидер болуу",
      international: "Эл аралык деңгээл",
      innov: "Инновация",
      achievements: "Биздин",
      achievementsHighlight: "жеткендиктерибиз",
      achievementsSubtitle: "9 жылдык ийгиликтүү жолубуз",
      founded: "Компания негизделген",
      foundedDesc: "Кичинекей кеңседен башталган жол",
      firstPartner: "Биринчи өнөктөштүк",
      firstPartnerDesc: "UzAuto Motors менен өнөктөштүк",
      expanded: "Кызматтар кеңейтилди",
      expandedDesc: "12 облуска жеткирүү",
      thousandCustomers: "1000+ кардар",
      thousandCustomersDesc: "Кардарлар саны 1000ден ашты",
      internationalPartner: "Эл аралык өнөктөштүк",
      internationalPartnerDesc: "Чет элдик компаниялар менен өнөктөштүк",
      fiveThousandCustomers: "5000+ кардар",
      fiveThousandCustomersDesc: "Эң ири жеткирүүчү компания",
      teamTitle: "Биздин",
      teamHighlight: "команда",
      teamSubtitle: "Кесипкөй жана билимдүү адистер",
      ceo: "CEO & Негиздөөчү",
      marketingDir: "Маркетинг директору",
      techDir: "Техникалык директор",
      customerDept: "Кардарлар бөлүмү",
      logisticsDept: "Логистика бөлүмү",
      hrDept: "HR бөлүмү",
      experienceLabel: "тажрыйба",
      reviewsTitle: "Кардарлар",
      reviewsHighlight: "пикирлери",
      reviewsSubtitle: "Алар биз жөнүндө эмне дешет",
      whyTitle: "Эмне үчүн",
      whyHighlight: "биз?",
      whySubtitle: "Бизди тандоонун 8 себеби",
      mostReliable: "Эң ишенимдүү",
      mostReliableDesc: "5000+ кардардын ишенимине ээ болду",
      fastDelivery: "Тез жеткирүү",
      fastDeliveryDesc: "1-4 күн ичинде жеткирүү",
      bestPrices: "Эң төмөн баалар",
      bestPricesDesc: "Түздөн-түз өндүрүүчүлөрдөн",
      support247: "24/7 Колдоо",
      support247Desc: "Кандай убакытта техникалык колдоо",
      wideRange: "Кең ассортимент",
      wideRangeDesc: "100+ түрдүү буюмдар",
      securePayment: "Коопсуз төлөм",
      securePaymentDesc: "SSL сертификаты менен корголгон",
      highSatisfaction: "98% ыраазы",
      highSatisfactionDesc: "Кардарларыбыздын 98% ыраазы",
      manyPartners: "100+ өнөктөштөр",
      manyPartnersDesc: "Ири компаниялар менен өнөктөштүк",
      ctaTitle: "Skilmax менен өнөктөшүңүз!",
      ctaDesc: "Эң жакшы шарттар жана сапаттуу кызматтар сизди күтөт",
      ctaButton: "Байланышуу",
      scroll: "Айлантуу"
    },
    tg: {
      heroBadge: "✦ МО КИСТЕМ? ✦",
      heroTitle: "Дар бораи",
      heroTitleHighlight: "мо",
      heroDescription: "Skilmax - бузургтарин ширкати таъминкунандаи мотосиклҳо ва скутерҳо дар Ӯзбекистон",
      customers: "Мизоҷон",
      satisfaction: "Қаноатмандӣ",
      regions: "Вилоятҳо",
      partners: "Ҳамкорон",
      support: "Дастгирӣ",
      experience: "Сол таҷриба",
      mission: "Миссия",
      vision: "Диди",
      values: "Арзишҳо",
      missionText: "Ба ҳар як мизоҷ беҳтарин, боэътимодтарин ва замонавитарин мотосиклҳо ва скутерҳоро пешниҳод кардан. Мо эҳтиёҷоти мизоҷони худро дар ҷои аввал мегузорем ва ба онҳо беҳтарин хизматрасониро пешниҳод мекунем.",
      visionText: "Бузургтарин ва боэътимодтарин ширкати таъминкунандаи мотосиклҳо ва скутерҳо дар Ӯзбекистон шудан. Ба бренди эътирофшуда дар сатҳи байналмилалӣ табдил ёфтан ва технологияҳои навро ҷорӣ кардан.",
      valuesText: "Арзишҳои мо",
      trust: "Боэътимодӣ",
      speed: "Тезӣ",
      quality: "Сифат",
      respect: "Эҳтиром",
      innovation: "Инноватсия",
      goal: "Ҳадафмандӣ",
      customerSatisfaction: "Қаноатмандии мизоҷон",
      technicalSupport: "Дастгирии техникӣ",
      leader: "Пешво будан",
      international: "Сатҳи байналмилалӣ",
      innov: "Инноватсия",
      achievements: "Дастовардҳои",
      achievementsHighlight: "мо",
      achievementsSubtitle: "Роҳи 9-солаи бомуваффақияти мо",
      founded: "Ширкат таъсис ёфт",
      foundedDesc: "Роҳ аз офисчаи хурд оғоз ёфт",
      firstPartner: "Ҳамкории аввал",
      firstPartnerDesc: "Ҳамкорӣ бо UzAuto Motors",
      expanded: "Хизматҳо васеъ карда шуданд",
      expandedDesc: "Расонидан ба 12 вилоят",
      thousandCustomers: "1000+ мизоҷ",
      thousandCustomersDesc: "Шумораи мизоҷон аз 1000 гузашт",
      internationalPartner: "Ҳамкории байналмилалӣ",
      internationalPartnerDesc: "Ҳамкорӣ бо ширкатҳои хориҷӣ",
      fiveThousandCustomers: "5000+ мизоҷ",
      fiveThousandCustomersDesc: "Бузургтарин ширкати таъминкунанда",
      teamTitle: "Дастаи",
      teamHighlight: "мо",
      teamSubtitle: "Мутахассисони касбӣ ва соҳибихтисос",
      ceo: "CEO & Асосгузор",
      marketingDir: "Директори маркетинг",
      techDir: "Директори техникӣ",
      customerDept: "Шӯъбаи мизоҷон",
      logisticsDept: "Шӯъбаи логистика",
      hrDept: "Шӯъбаи HR",
      experienceLabel: "таҷриба",
      reviewsTitle: "Ақидаҳои",
      reviewsHighlight: "мизоҷон",
      reviewsSubtitle: "Онҳо дар бораи мо чӣ мегӯянд",
      whyTitle: "Чаро",
      whyHighlight: "мо?",
      whySubtitle: "8 сабаби интихоби мо",
      mostReliable: "Боэътимодтарин",
      mostReliableDesc: "Эътимоди 5000+ мизоҷро ба даст овардааст",
      fastDelivery: "Расонидани тез",
      fastDeliveryDesc: "Расонидан дар 1-4 рӯз",
      bestPrices: "Беҳтарин нархҳо",
      bestPricesDesc: "Бевосита аз истеҳсолкунандагон",
      support247: "Дастгирии 24/7",
      support247Desc: "Дастгирии техникӣ дар вақти дилхоҳ",
      wideRange: "Ассортименти васеъ",
      wideRangeDesc: "100+ намуди молҳо",
      securePayment: "Пардохти бехатар",
      securePaymentDesc: "Бо сертификати SSL муҳофизат карда мешавад",
      highSatisfaction: "98% қаноатманд",
      highSatisfactionDesc: "98% мизоҷони мо қаноатманданд",
      manyPartners: "100+ ҳамкорон",
      manyPartnersDesc: "Ҳамкорӣ бо ширкатҳои бузург",
      ctaTitle: "Бо Skilmax ҳамкорӣ кунед!",
      ctaDesc: "Беҳтарин шароитҳо ва хизматҳои сифатӣ интизори шумоянд",
      ctaButton: "Тамос",
      scroll: "Ҷойивазкунӣ"
    },
    tr: {
      heroBadge: "✦ BİZ KİMİZ? ✦",
      heroTitle: "Hakkımızda",
      heroTitleHighlight: "",
      heroDescription: "Skilmax - Özbekistan'ın en büyük motosiklet ve scooter tedarik şirketi",
      customers: "Müşteri",
      satisfaction: "Memnuniyet",
      regions: "Bölge",
      partners: "Partner",
      support: "Destek",
      experience: "Yıl tecrübe",
      mission: "Misyon",
      vision: "Vizyon",
      values: "Değerler",
      missionText: "Her müşteriye en kaliteli, en güvenilir ve en modern motosikletleri ve scooter'ları sunmak. Müşterilerimizin ihtiyaçlarını ön planda tutuyor ve onlara en iyi hizmeti sunmaya çalışıyoruz.",
      visionText: "Özbekistan'ın en büyük ve en güvenilir motosiklet ve scooter tedarik şirketi olmak. Uluslararası alanda tanınan bir marka olmak ve yeni teknolojileri tanıtmak.",
      valuesText: "Değerlerimiz",
      trust: "Güvenilirlik",
      speed: "Hız",
      quality: "Kalite",
      respect: "Saygı",
      innovation: "Yenilik",
      goal: "Hedef odaklı",
      customerSatisfaction: "Müşteri memnuniyeti",
      technicalSupport: "Teknik destek",
      leader: "Lider olmak",
      international: "Uluslararası seviye",
      innov: "Yenilik",
      achievements: "Başarılarımız",
      achievementsHighlight: "",
      achievementsSubtitle: "9 yıllık başarılı yolculuğumuz",
      founded: "Şirket kuruldu",
      foundedDesc: "Küçük bir ofisten başlayan yolculuk",
      firstPartner: "İlk işbirliği",
      firstPartnerDesc: "UzAuto Motors ile işbirliği",
      expanded: "Hizmetler genişletildi",
      expandedDesc: "12 bölgeye teslimat",
      thousandCustomers: "1000+ müşteri",
      thousandCustomersDesc: "Müşteri sayısı 1000'i aştı",
      internationalPartner: "Uluslararası işbirliği",
      internationalPartnerDesc: "Yabancı şirketlerle işbirliği",
      fiveThousandCustomers: "5000+ müşteri",
      fiveThousandCustomersDesc: "En büyük tedarik şirketi",
      teamTitle: "Ekibimiz",
      teamHighlight: "",
      teamSubtitle: "Profesyonel ve kalifiye uzmanlar",
      ceo: "CEO & Kurucu",
      marketingDir: "Pazarlama Direktörü",
      techDir: "Teknik Direktör",
      customerDept: "Müşteri Bölümü",
      logisticsDept: "Lojistik Bölümü",
      hrDept: "İK Bölümü",
      experienceLabel: "tecrübe",
      reviewsTitle: "Müşteri",
      reviewsHighlight: "Yorumları",
      reviewsSubtitle: "Bizim hakkımızda ne diyorlar",
      whyTitle: "Neden",
      whyHighlight: "Biz?",
      whySubtitle: "Bizi seçmek için 8 neden",
      mostReliable: "En güvenilir",
      mostReliableDesc: "5000+ müşterinin güvenini kazandı",
      fastDelivery: "Hızlı teslimat",
      fastDeliveryDesc: "1-4 günde teslimat",
      bestPrices: "En iyi fiyatlar",
      bestPricesDesc: "Doğrudan üreticilerden",
      support247: "7/24 Destek",
      support247Desc: "Her zaman teknik destek",
      wideRange: "Geniş ürün yelpazesi",
      wideRangeDesc: "100+ çeşit ürün",
      securePayment: "Güvenli ödeme",
      securePaymentDesc: "SSL sertifikası ile korunuyor",
      highSatisfaction: "98% memnun",
      highSatisfactionDesc: "Müşterilerimizin %98'i memnun",
      manyPartners: "100+ partner",
      manyPartnersDesc: "Büyük şirketlerle işbirliği",
      ctaTitle: "Skilmax ile işbirliği yapın!",
      ctaDesc: "En iyi koşullar ve kaliteli hizmetler sizi bekliyor",
      ctaButton: "İletişim",
      scroll: "Kaydır"
    }
  }

  // Tilni localStorage dan olish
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

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.animate-on-scroll')
      elements.forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight - 100) {
          el.classList.add('animated')
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const stats = [
    { number: '5000+', label: t.customers, icon: '👥', color: '#ff4444' },
    { number: '98%', label: t.satisfaction, icon: '⭐', color: '#ff8844' },
    { number: '12+', label: t.regions, icon: '📍', color: '#00bfff' },
    { number: '100+', label: t.partners, icon: '🤝', color: '#4caf50' },
    { number: '24/7', label: t.support, icon: '💬', color: '#9b59b6' },
    { number: '10+', label: t.experience, icon: '🏆', color: '#e74c3c' }
  ]

  const team = [
    { name: 'Alisher Karimov', position: t.ceo, icon: '👨‍💼', experience: '15 yil', color: '#ff4444' },
    { name: 'Dilnoza Rahimova', position: t.marketingDir, icon: '👩‍💼', experience: '10 yil', color: '#ff8844' },
    { name: 'Jasur Toshmatov', position: t.techDir, icon: '👨‍🔧', experience: '12 yil', color: '#00bfff' },
    { name: 'Gulnora Saidova', position: t.customerDept, icon: '👩‍💻', experience: '8 yil', color: '#4caf50' },
    { name: 'Sherzod Alimov', position: t.logisticsDept, icon: '🚚', experience: '9 yil', color: '#9b59b6' },
    { name: 'Madina Azimova', position: t.hrDept, icon: '👩‍🎓', experience: '7 yil', color: '#e74c3c' }
  ]

  const reviews = [
    { name: 'Shoxrux Karimov', position: 'UzAuto Motors', text: 'Skilmax bilan hamkorlik qilish biz uchun katta imkoniyat bo\'ldi. Ular eng ishonchli va sifatli hamkorlardan biri.', rating: 5, avatar: '👨‍💼', date: '2024-01-15' },
    { name: 'Madina Azimova', position: 'Beeline Uzbekistan', text: 'Professional jamoa va yuqori sifatli xizmat. Hamkorlikdan juda mamnunmiz. Kelajakda ham hamkorlikni davom ettiramiz.', rating: 5, avatar: '👩‍💼', date: '2024-02-20' },
    { name: 'Jasur Rahimov', position: 'Payme', text: 'Tezkor yetkazib berish va sifatli mahsulotlar. Skilmax eng yaxshi tanlov! Barcha majburiyatlar o\'z vaqtida bajariladi.', rating: 5, avatar: '👨‍💻', date: '2024-03-10' },
    { name: 'Nilufar Karimova', position: 'Click', text: 'Ishonchli hamkor. Barcha taklif va talablarimiz inobatga olinadi. Tavsiya qilaman!', rating: 5, avatar: '👩‍💻', date: '2024-01-05' },
    { name: 'Bobur Saidov', position: 'Humo', text: 'Sifatli mahsulotlar va ajoyib xizmat. Skilmax eng zo\'r!', rating: 5, avatar: '👨‍💼', date: '2024-02-28' }
  ]

  const achievements = [
    { year: '2015', title: t.founded, desc: t.foundedDesc, icon: '🌟', color: '#ff4444' },
    { year: '2017', title: t.firstPartner, desc: t.firstPartnerDesc, icon: '🤝', color: '#ff8844' },
    { year: '2019', title: t.expanded, desc: t.expandedDesc, icon: '🚚', color: '#00bfff' },
    { year: '2021', title: t.thousandCustomers, desc: t.thousandCustomersDesc, icon: '🎉', color: '#4caf50' },
    { year: '2023', title: t.internationalPartner, desc: t.internationalPartnerDesc, icon: '🌍', color: '#9b59b6' },
    { year: '2024', title: t.fiveThousandCustomers, desc: t.fiveThousandCustomersDesc, icon: '🏆', color: '#e74c3c' }
  ]

  const reasons = [
    { title: t.mostReliable, desc: t.mostReliableDesc, icon: '🏆' },
    { title: t.fastDelivery, desc: t.fastDeliveryDesc, icon: '🚚' },
    { title: t.bestPrices, desc: t.bestPricesDesc, icon: '💰' },
    { title: t.support247, desc: t.support247Desc, icon: '🔧' },
    { title: t.wideRange, desc: t.wideRangeDesc, icon: '📦' },
    { title: t.securePayment, desc: t.securePaymentDesc, icon: '🔒' },
    { title: t.highSatisfaction, desc: t.highSatisfactionDesc, icon: '⭐' },
    { title: t.manyPartners, desc: t.manyPartnersDesc, icon: '🤝' }
  ]

  return (
    <div className="about-page">
      {/* 3D Hero Section */}
      <div className="about-hero-3d">
        <div className="hero-3d-container">
          <div className="hero-3d-cube">
            <div className="cube-face front">🏍️</div>
            <div className="cube-face back">⚡</div>
            <div className="cube-face right">🚀</div>
            <div className="cube-face left">💎</div>
            <div className="cube-face top">⭐</div>
            <div className="cube-face bottom">🏆</div>
          </div>
        </div>
        <div className="about-hero-content">
          <div className="hero-badge">{t.heroBadge}</div>
          <h1 className="hero-title">
            <span className="title-word">{t.heroTitle}</span>
            <span className="title-word highlight"> {t.heroTitleHighlight}</span>
          </h1>
          <p className="hero-description">{t.heroDescription}</p>
        </div>
        <div className="hero-scroll-indicator">
          <span>{t.scroll}</span>
          <div className="scroll-mouse"></div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section-3d">
        <div className="container">
          <div className="stats-grid-3d">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-card-3d animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="stat-card-inner">
                  <div className="stat-front">
                    <div className="stat-icon">{stat.icon}</div>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                  <div className="stat-back" style={{ background: `${stat.color}20` }}>
                    <div className="stat-icon-large">{stat.icon}</div>
                    <div className="stat-text">Skilmax bilan</div>
                    <div className="stat-text-small">{stat.number} {stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Vision Section */}
      <div className="mission-section">
        <div className="container">
          <div className="tabs-container">
            <div className="tabs">
              <button className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`} onClick={() => setActiveTab('mission')}>
                <span>🎯</span> {t.mission}
              </button>
              <button className={`tab-btn ${activeTab === 'vision' ? 'active' : ''}`} onClick={() => setActiveTab('vision')}>
                <span>👁️</span> {t.vision}
              </button>
              <button className={`tab-btn ${activeTab === 'values' ? 'active' : ''}`} onClick={() => setActiveTab('values')}>
                <span>💎</span> {t.values}
              </button>
            </div>
            <div className="tab-content">
              {activeTab === 'mission' && (
                <div className="mission-content animate-fade">
                  <div className="mission-icon">🎯</div>
                  <h3>{t.mission}</h3>
                  <p>{t.missionText}</p>
                  <div className="mission-stats">
                    <div className="mission-stat">
                      <span className="stat-value">100%</span>
                      <span className="stat-desc">{t.customerSatisfaction}</span>
                    </div>
                    <div className="mission-stat">
                      <span className="stat-value">24/7</span>
                      <span className="stat-desc">{t.technicalSupport}</span>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'vision' && (
                <div className="vision-content animate-fade">
                  <div className="vision-icon">👁️</div>
                  <h3>{t.vision}</h3>
                  <p>{t.visionText}</p>
                  <div className="vision-goals">
                    <div className="goal">🏆 {t.leader}</div>
                    <div className="goal">🌍 {t.international}</div>
                    <div className="goal">💡 {t.innov}</div>
                  </div>
                </div>
              )}
              {activeTab === 'values' && (
                <div className="values-content animate-fade">
                  <div className="values-icon">💎</div>
                  <h3>{t.valuesText}</h3>
                  <div className="values-grid">
                    <div className="value-item">🔒 {t.trust}</div>
                    <div className="value-item">⚡ {t.speed}</div>
                    <div className="value-item">💎 {t.quality}</div>
                    <div className="value-item">🤝 {t.respect}</div>
                    <div className="value-item">🌟 {t.innovation}</div>
                    <div className="value-item">🎯 {t.goal}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Timeline */}
      <div className="achievements-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.achievements} <span>{t.achievementsHighlight}</span></h2>
            <p>{t.achievementsSubtitle}</p>
          </div>
          <div className="timeline-3d">
            <div className="timeline-line"></div>
            {achievements.map((item, index) => (
              <div key={index} className="timeline-item animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="timeline-icon" style={{ background: `${item.color}20`, color: item.color }}>
                  {item.icon}
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.teamTitle} <span>{t.teamHighlight}</span></h2>
            <p>{t.teamSubtitle}</p>
          </div>
          <div className="team-grid-3d">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="team-card-3d animate-on-scroll"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="team-card-inner">
                  <div className="team-front">
                    <div className="team-avatar">{member.icon}</div>
                    <h4>{member.name}</h4>
                    <p className="team-position">{member.position}</p>
                  </div>
                  <div className="team-back" style={{ background: `${member.color}20` }}>
                    <div className="team-experience">
                      <span>📅</span>
                      <p>{member.experience} {t.experienceLabel}</p>
                    </div>
                    <div className="team-contact">
                      <span>✉️</span>
                      <p>Email</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Swiper Section */}
      <div className="reviews-section-swiper">
        <div className="container">
          <div className="section-header">
            <h2>{t.reviewsTitle} <span>{t.reviewsHighlight}</span></h2>
            <p>{t.reviewsSubtitle}</p>
          </div>
          <Swiper
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            effect="fade"
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={true}
            loop={true}
            speed={800}
            className="reviews-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="review-3d-card">
                  <div className="review-card-content">
                    <div className="review-quote">"</div>
                    <div className="review-avatar-large">{review.avatar}</div>
                    <div className="review-stars">
                      {'⭐'.repeat(review.rating)}
                    </div>
                    <p className="review-text-large">"{review.text}"</p>
                    <h4 className="review-name-large">{review.name}</h4>
                    <p className="review-position-large">{review.position}</p>
                    <div className="review-date">{review.date}</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="whychoose-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.whyTitle} <span>{t.whyHighlight}</span></h2>
            <p>{t.whySubtitle}</p>
          </div>
          <div className="reasons-grid-3d">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-3d-card animate-on-scroll" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="reason-3d-inner">
                  <div className="reason-front">
                    <div className="reason-icon">{reason.icon}</div>
                    <h4>{reason.title}</h4>
                  </div>
                  <div className="reason-back">
                    <p>{reason.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section-3d">
        <div className="container">
          <div className="cta-wrapper-3d">
            <div className="cta-3d-content">
              <div className="cta-3d-icon">🚀</div>
              <h3>{t.ctaTitle}</h3>
              <p>{t.ctaDesc}</p>
              <button className="cta-3d-btn" onClick={() => window.location.href = '/kontaktlar'}>
                {t.ctaButton}
                <svg viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bizhaqimizda