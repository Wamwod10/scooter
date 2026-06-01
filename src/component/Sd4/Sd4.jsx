// Kontaktlar.jsx - 8 til bilan va Telegram botga xabarlar yuborish
import React, { useState, useEffect } from 'react'
import './Sd4.css'

const Kontaktlar = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    type: 'cooperation'
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [language, setLanguage] = useState('uz')

  // Telegram bot sozlamalari
  const TELEGRAM_BOT_TOKEN = "7442969242:AAEV926shu53YgtxGGxkO0-oHB6BzlsGJ4E"
  const TELEGRAM_CHAT_ID = "-1003901686921"

  // 8 ta til - Home3 bilan bir xil
  const translations = {
    uz: {
      heroBadge: "✦ BIZ BILAN BOG'LANING ✦",
      heroTitle: "Biz bilan",
      heroTitleHighlight: "bog'laning",
      heroDescription: "Savol, taklif yoki hamkorlik uchun bizga murojaat qiling. Sizga yordam berishdan mamnunmiz!",
      customers: "Mijozlar",
      satisfaction: "Mamnuniyat",
      support: "Support",
      regions: "Viloyatlar",
      ourAddress: "Bizning",
      addressHighlight: "manzil",
      address: "Manzil",
      phone: "Telefon",
      email: "Email",
      workingHours: "Ish vaqti",
      addressText: "Toshkent shahri, Chilonzor tumani, Bunyodkor ko'chasi 123-uy",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Du - Shan: 9:00 - 19:00",
      workSunday: "Yakshanba: Dam olish kuni",
      whyTitle: "Nega",
      whyHighlight: "Skilmax?",
      whySubtitle: "Bizni tanlashning 6 ta sababi",
      quality: "Sifat kafolati",
      qualityDesc: "Barcha mahsulotlarimiz sertifikatlangan va 1 yil kafolat bilan",
      fastDelivery: "Tezkor yetkazib berish",
      fastDeliveryDesc: "O'zbekiston bo'ylab 1-4 kun ichida yetkazib berish",
      bestPrices: "Eng past narxlar",
      bestPricesDesc: "To'g'ridan-to'g'ri ishlab chiqaruvchilardan eng qulay narxlar",
      professional: "Professional xizmat",
      professionalDesc: "Malakali mutaxassislar va 24/7 texnik yordam",
      wideRange: "Keng assortiment",
      wideRangeDesc: "100+ turdagi mahsulotlar va aksessuarlar",
      reliable: "Ishonchli hamkorlik",
      reliableDesc: "100+ korxona va tashkilotlar bilan hamkorlik",
      ourPartners: "Bizning",
      partnersHighlight: "hamkorlarimiz",
      partnersSubtitle: "Ishonchli hamkorlarimiz",
      customerReviews: "Mijozlar",
      reviewsHighlight: "fikrlari",
      reviewsSubtitle: "Biz haqimizda ular nim deyishadi",
      cooperation: "Hamkorlik uchun murojaat qiling",
      cooperationDesc: "Biz bilan hamkorlik qilish orqali siz quyidagi imtiyozlarga ega bo'lasiz:",
      benefits1: "Maxsus hamkorlik narxlari",
      benefits2: "Bepul yetkazib berish",
      benefits3: "Kechiktirilgan to'lov imkoniyati",
      benefits4: "Shaxsiy menejer",
      benefits5: "Marketing yordami",
      yourName: "Ismingiz *",
      emailAddress: "Email manzil *",
      phoneNumber: "Telefon raqam *",
      companyName: "Kompaniya nomi",
      cooperationType: "Hamkorlik",
      question: "Savol",
      complaint: "Taklif / Shikoyat",
      other: "Boshqa",
      yourMessage: "Xabaringiz *",
      send: "Yuborish",
      successMessage: "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.",
      faqTitle: "Ko'p so'raladigan",
      faqHighlight: "savollar",
      faqSubtitle: "Sizni qiziqtirgan savollarga javoblar",
      faq1Question: "Qanday qilib hamkor bo'lish mumkin?",
      faq1Answer: "Yuqoridagi forma orqali o'z ma'lumotlaringizni qoldiring. Bizning menejerimiz 24 soat ichida siz bilan bog'lanadi.",
      faq2Question: "Hamkorlik shartlari qanday?",
      faq2Answer: "Hamkorlarimizga maxsus narxlar, kechiktirilgan to'lov va bepul yetkazib berish imkoniyatlari taqdim etiladi.",
      faq3Question: "Mahsulotlarni ko'rib chiqish mumkinmi?",
      faq3Answer: "Ha, bizning showroomimizga tashrif buyurib, mahsulotlarni jonli ko'rib chiqishingiz mumkin.",
      faq4Question: "Texnik yordam qanday?",
      faq4Answer: "Biz 24/7 texnik yordam xizmatini taqdim etamiz. Har qanday muammoda mutaxassislarimiz yordam beradi.",
      ctaTitle: "Keling, birgalikda ishlaylik!",
      ctaDesc: "100+ kompaniya Skilmax bilan hamkorlik qiladi. Siz ham ular safiga qo'shiling!",
      ctaButton: "Hamkor bo'lish"
    },
    ru: {
      heroBadge: "✦ СВЯЖИТЕСЬ С НАМИ ✦",
      heroTitle: "Свяжитесь",
      heroTitleHighlight: "с нами",
      heroDescription: "По любым вопросам, предложениям или сотрудничеству. Мы будем рады вам помочь!",
      customers: "Клиентов",
      satisfaction: "Довольны",
      support: "Поддержка",
      regions: "Регионов",
      ourAddress: "Наш",
      addressHighlight: "адрес",
      address: "Адрес",
      phone: "Телефон",
      email: "Email",
      workingHours: "Режим работы",
      addressText: "г. Ташкент, Чиланзарский район, улица Бунёдкор, 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Пн - Сб: 9:00 - 19:00",
      workSunday: "Воскресенье: Выходной",
      whyTitle: "Почему",
      whyHighlight: "Skilmax?",
      whySubtitle: "6 причин выбрать нас",
      quality: "Гарантия качества",
      qualityDesc: "Вся продукция сертифицирована и имеет 1 год гарантии",
      fastDelivery: "Быстрая доставка",
      fastDeliveryDesc: "Доставка по Узбекистану за 1-4 дня",
      bestPrices: "Лучшие цены",
      bestPricesDesc: "Самые выгодные цены от производителей",
      professional: "Профессиональный сервис",
      professionalDesc: "Квалифицированные специалисты и 24/7 техподдержка",
      wideRange: "Широкий ассортимент",
      wideRangeDesc: "100+ видов товаров и аксессуаров",
      reliable: "Надежное сотрудничество",
      reliableDesc: "Сотрудничество с 100+ предприятиями",
      ourPartners: "Наши",
      partnersHighlight: "партнеры",
      partnersSubtitle: "Наши надежные партнеры",
      customerReviews: "Отзывы",
      reviewsHighlight: "клиентов",
      reviewsSubtitle: "Что они говорят о нас",
      cooperation: "Свяжитесь для сотрудничества",
      cooperationDesc: "Сотрудничая с нами, вы получаете следующие преимущества:",
      benefits1: "Специальные цены для партнеров",
      benefits2: "Бесплатная доставка",
      benefits3: "Отсрочка платежа",
      benefits4: "Личный менеджер",
      benefits5: "Маркетинговая поддержка",
      yourName: "Ваше имя *",
      emailAddress: "Email адрес *",
      phoneNumber: "Номер телефона *",
      companyName: "Название компании",
      cooperationType: "Сотрудничество",
      question: "Вопрос",
      complaint: "Предложение / Жалоба",
      other: "Другое",
      yourMessage: "Ваше сообщение *",
      send: "Отправить",
      successMessage: "Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.",
      faqTitle: "Часто задаваемые",
      faqHighlight: "вопросы",
      faqSubtitle: "Ответы на интересующие вас вопросы",
      faq1Question: "Как стать партнером?",
      faq1Answer: "Оставьте свои данные в форме выше. Наш менеджер свяжется с вами в течение 24 часов.",
      faq2Question: "Какие условия сотрудничества?",
      faq2Answer: "Партнерам предоставляются специальные цены, отсрочка платежа и бесплатная доставка.",
      faq3Question: "Можно ли посмотреть товары?",
      faq3Answer: "Да, вы можете посетить наш шоурум и посмотреть товары вживую.",
      faq4Question: "Какая техническая поддержка?",
      faq4Answer: "Мы предоставляем круглосуточную техническую поддержку. Наши специалисты помогут с любой проблемой.",
      ctaTitle: "Давайте работать вместе!",
      ctaDesc: "100+ компаний сотрудничают со Skilmax. Присоединяйтесь к ним!",
      ctaButton: "Стать партнером"
    },
    en: {
      heroBadge: "✦ CONTACT US ✦",
      heroTitle: "Contact",
      heroTitleHighlight: "Us",
      heroDescription: "For any questions, suggestions or cooperation. We will be happy to help you!",
      customers: "Customers",
      satisfaction: "Satisfaction",
      support: "Support",
      regions: "Regions",
      ourAddress: "Our",
      addressHighlight: "Address",
      address: "Address",
      phone: "Phone",
      email: "Email",
      workingHours: "Working Hours",
      addressText: "Tashkent city, Chilanzar district, Bunyodkor street 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Mon - Sat: 9:00 - 19:00",
      workSunday: "Sunday: Day off",
      whyTitle: "Why",
      whyHighlight: "Skilmax?",
      whySubtitle: "6 reasons to choose us",
      quality: "Quality Guarantee",
      qualityDesc: "All our products are certified and have 1 year warranty",
      fastDelivery: "Fast Delivery",
      fastDeliveryDesc: "Delivery throughout Uzbekistan in 1-4 days",
      bestPrices: "Best Prices",
      bestPricesDesc: "Best prices directly from manufacturers",
      professional: "Professional Service",
      professionalDesc: "Qualified specialists and 24/7 technical support",
      wideRange: "Wide Range",
      wideRangeDesc: "100+ types of products and accessories",
      reliable: "Reliable Partnership",
      reliableDesc: "Cooperation with 100+ enterprises",
      ourPartners: "Our",
      partnersHighlight: "Partners",
      partnersSubtitle: "Our trusted partners",
      customerReviews: "Customer",
      reviewsHighlight: "Reviews",
      reviewsSubtitle: "What they say about us",
      cooperation: "Contact for Cooperation",
      cooperationDesc: "By cooperating with us, you get the following benefits:",
      benefits1: "Special partner prices",
      benefits2: "Free delivery",
      benefits3: "Deferred payment option",
      benefits4: "Personal manager",
      benefits5: "Marketing support",
      yourName: "Your name *",
      emailAddress: "Email address *",
      phoneNumber: "Phone number *",
      companyName: "Company name",
      cooperationType: "Cooperation",
      question: "Question",
      complaint: "Suggestion / Complaint",
      other: "Other",
      yourMessage: "Your message *",
      send: "Send",
      successMessage: "Your message has been sent successfully! We will contact you soon.",
      faqTitle: "Frequently Asked",
      faqHighlight: "Questions",
      faqSubtitle: "Answers to your questions",
      faq1Question: "How to become a partner?",
      faq1Answer: "Leave your details in the form above. Our manager will contact you within 24 hours.",
      faq2Question: "What are the cooperation terms?",
      faq2Answer: "Partners receive special prices, deferred payment and free delivery.",
      faq3Question: "Can I see the products?",
      faq3Answer: "Yes, you can visit our showroom and see the products in person.",
      faq4Question: "What technical support is available?",
      faq4Answer: "We provide 24/7 technical support. Our specialists will help with any problem.",
      ctaTitle: "Let's work together!",
      ctaDesc: "100+ companies cooperate with Skilmax. Join them!",
      ctaButton: "Become a partner"
    },
    zh: {
      heroBadge: "✦ 联系我们 ✦",
      heroTitle: "联系",
      heroTitleHighlight: "我们",
      heroDescription: "如有任何问题、建议或合作需求，请与我们联系。我们很乐意帮助您！",
      customers: "客户",
      satisfaction: "满意度",
      support: "支持",
      regions: "地区",
      ourAddress: "我们的",
      addressHighlight: "地址",
      address: "地址",
      phone: "电话",
      email: "邮箱",
      workingHours: "工作时间",
      addressText: "塔什干市, Chilanzar区, Bunyodkor街123号",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "周一至周六: 9:00 - 19:00",
      workSunday: "周日: 休息",
      whyTitle: "为什么选择",
      whyHighlight: "Skilmax?",
      whySubtitle: "选择我们的6个理由",
      quality: "质量保证",
      qualityDesc: "所有产品均通过认证，提供1年保修",
      fastDelivery: "快速配送",
      fastDeliveryDesc: "乌兹别克斯坦全境1-4天送达",
      bestPrices: "最优价格",
      bestPricesDesc: "直接从制造商获得最优惠价格",
      professional: "专业服务",
      professionalDesc: "专业技术人员和24/7技术支持",
      wideRange: "种类丰富",
      wideRangeDesc: "100多种产品和配件",
      reliable: "可靠合作",
      reliableDesc: "与100多家企业合作",
      ourPartners: "我们的",
      partnersHighlight: "合作伙伴",
      partnersSubtitle: "我们信赖的合作伙伴",
      customerReviews: "客户",
      reviewsHighlight: "评价",
      reviewsSubtitle: "他们对我们评价",
      cooperation: "联系合作",
      cooperationDesc: "与我们合作，您将获得以下好处：",
      benefits1: "合作伙伴专属价格",
      benefits2: "免费配送",
      benefits3: "延期付款选项",
      benefits4: "专属客户经理",
      benefits5: "营销支持",
      yourName: "您的姓名 *",
      emailAddress: "邮箱地址 *",
      phoneNumber: "电话号码 *",
      companyName: "公司名称",
      cooperationType: "合作",
      question: "问题",
      complaint: "建议/投诉",
      other: "其他",
      yourMessage: "您的消息 *",
      send: "发送",
      successMessage: "您的消息已成功发送！我们将尽快与您联系。",
      faqTitle: "常见",
      faqHighlight: "问题",
      faqSubtitle: "您关心的问题答案",
      faq1Question: "如何成为合作伙伴？",
      faq1Answer: "请在上方表格中留下您的信息。我们的经理将在24小时内与您联系。",
      faq2Question: "合作条件是什么？",
      faq2Answer: "合作伙伴享有专属价格、延期付款和免费配送。",
      faq3Question: "可以看产品吗？",
      faq3Answer: "可以，您可以访问我们的展厅亲自查看产品。",
      faq4Question: "提供什么技术支持？",
      faq4Answer: "我们提供24/7技术支持。我们的专业人员会帮助解决任何问题。",
      ctaTitle: "让我们一起工作！",
      ctaDesc: "100多家公司与Skilmax合作。加入他们！",
      ctaButton: "成为合作伙伴"
    },
    kk: {
      heroBadge: "✦ БІЗБЕН БАЙЛАНЫСЫҢЫЗ ✦",
      heroTitle: "Бізбен",
      heroTitleHighlight: "байланысыңыз",
      heroDescription: "Кез келген сұрақ, ұсыныс немесе ынтымақтастық бойынша бізге хабарласыңыз. Біз сізге көмектесуге қуаныштымыз!",
      customers: "Клиенттер",
      satisfaction: "Қанағат",
      support: "Қолдау",
      regions: "Облыстар",
      ourAddress: "Біздің",
      addressHighlight: "мекенжай",
      address: "Мекенжай",
      phone: "Телефон",
      email: "Email",
      workingHours: "Жұмыс уақыты",
      addressText: "Ташкент қ., Шиланзар ауданы, Бүнядкор көшесі 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Дс - Сб: 9:00 - 19:00",
      workSunday: "Жексенбі: Демалыс",
      whyTitle: "Неге",
      whyHighlight: "Skilmax?",
      whySubtitle: "Бізді таңдаудың 6 себебі",
      quality: "Сапа кепілдігі",
      qualityDesc: "Барлық өнімдеріміз сертификатталған және 1 жыл кепілдікпен",
      fastDelivery: "Жылдам жеткізу",
      fastDeliveryDesc: "Өзбекстан бойынша 1-4 күн ішінде жеткізу",
      bestPrices: "Ең төмен бағалар",
      bestPricesDesc: "Өндірушілерден ең қолайлы бағалар",
      professional: "Кәсіби қызмет",
      professionalDesc: "Білікті мамандар және 24/7 техникалық қолдау",
      wideRange: "Кең ассортимент",
      wideRangeDesc: "100+ түрлі өнімдер мен аксессуарлар",
      reliable: "Сенімді ынтымақтастық",
      reliableDesc: "100+ кәсіпорынмен ынтымақтастық",
      ourPartners: "Біздің",
      partnersHighlight: "серіктестер",
      partnersSubtitle: "Сенімді серіктестеріміз",
      customerReviews: "Тұтынушылар",
      reviewsHighlight: "пікірлері",
      reviewsSubtitle: "Олар біз туралы не дейді",
      cooperation: "Ынтымақтастық үшін хабарласыңыз",
      cooperationDesc: "Бізбен ынтымақтастық арқылы сіз келесі артықшылықтарға ие боласыз:",
      benefits1: "Арнайы серіктестік бағалары",
      benefits2: "Тегін жеткізу",
      benefits3: "Төлемді кейінге қалдыру мүмкіндігі",
      benefits4: "Жеке менеджер",
      benefits5: "Маркетингтік көмек",
      yourName: "Атыңыз *",
      emailAddress: "Email мекенжай *",
      phoneNumber: "Телефон нөмірі *",
      companyName: "Компания атауы",
      cooperationType: "Ынтымақтастық",
      question: "Сұрақ",
      complaint: "Ұсыныс / Шағым",
      other: "Басқа",
      yourMessage: "Хабарламаңыз *",
      send: "Жіберу",
      successMessage: "Хабарламаңыз сәтті жіберілді! Біз жақын арада сізбен байланысамыз.",
      faqTitle: "Жиі қойылатын",
      faqHighlight: "сұрақтар",
      faqSubtitle: "Сізді қызықтыратын сұрақтарға жауаптар",
      faq1Question: "Қалай серіктес бола аламын?",
      faq1Answer: "Жоғарыдағы форма арқылы өз мәліметтеріңізді қалдырыңыз. Біздің менеджер 24 сағат ішінде сізбен байланысады.",
      faq2Question: "Серіктестік шарттары қандай?",
      faq2Answer: "Серіктестерге арнайы бағалар, төлемді кейінге қалдыру және тегін жеткізу ұсынылады.",
      faq3Question: "Өнімдерді көруге бола ма?",
      faq3Answer: "Иә, біздің шоурумға келіп, өнімдерді көре аласыз.",
      faq4Question: "Техникалық қолдау қандай?",
      faq4Answer: "Біз 24/7 техникалық қолдау көрсетеміз. Біздің мамандар кез келген мәселеде көмектеседі.",
      ctaTitle: "Бірге жұмыс істейік!",
      ctaDesc: "100+ компания Skilmax-пен ынтымақтасады. Сіз де олардың қатарына қосылыңыз!",
      ctaButton: "Серіктес болу"
    },
    ky: {
      heroBadge: "✦ БИЗ МЕНЕН БАЙЛАНЫШЫҢЫЗ ✦",
      heroTitle: "Биз менен",
      heroTitleHighlight: "байланышыңыз",
      heroDescription: "Суроо, сунуш же кызматташтык боюнча бизге кайрылыңыз. Биз сизге жардам берүүгө кубанычтабыз!",
      customers: "Кардарлар",
      satisfaction: "Ыраазычылык",
      support: "Колдоо",
      regions: "Облустар",
      ourAddress: "Биздин",
      addressHighlight: "дарек",
      address: "Дарек",
      phone: "Телефон",
      email: "Email",
      workingHours: "Иш убактысы",
      addressText: "Ташкент ш., Чиланзар р-ну, Бүнядкор көчөсү 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Дүй - Ишм: 9:00 - 19:00",
      workSunday: "Жекшемби: Дем алыш",
      whyTitle: "Эмне үчүн",
      whyHighlight: "Skilmax?",
      whySubtitle: "Бизди тандоонун 6 себеби",
      quality: "Сапат кепилдиги",
      qualityDesc: "Бардык буюмдарыбыз сертификатталган жана 1 жыл кепилдик менен",
      fastDelivery: "Тез жеткирүү",
      fastDeliveryDesc: "Өзбекстан боюнча 1-4 күн ичинде жеткирүү",
      bestPrices: "Эң төмөн баалар",
      bestPricesDesc: "Түздөн-түз өндүрүүчүлөрдөн эң ыңгайлуу баалар",
      professional: "Кесипкөй кызмат",
      professionalDesc: "Биликтүү адистер жана 24/7 техникалык колдоо",
      wideRange: "Кең ассортимент",
      wideRangeDesc: "100+ түрдүү буюмдар жана аксессуарлар",
      reliable: "Ишенимдүү кызматташтык",
      reliableDesc: "100+ ишкана менен кызматташтык",
      ourPartners: "Биздин",
      partnersHighlight: "өнөктөштөр",
      partnersSubtitle: "Ишенимдүү өнөктөштөрүбүз",
      customerReviews: "Кардарлар",
      reviewsHighlight: "пикирлери",
      reviewsSubtitle: "Алар биз жөнүндө эмне дешет",
      cooperation: "Кызматташтык үчүн кайрылыңыз",
      cooperationDesc: "Биз менен кызматташуу аркылуу сиз төмөнкү артыкчылыктарга ээ болосуз:",
      benefits1: "Атайын өнөктөштүк баалары",
      benefits2: "Бекер жеткирүү",
      benefits3: "Төлөмдү кийинкиге калтыруу мүмкүнчүлүгү",
      benefits4: "Жеке менеджер",
      benefits5: "Маркетингдик жардам",
      yourName: "Атыңыз *",
      emailAddress: "Email дареги *",
      phoneNumber: "Телефон номери *",
      companyName: "Компаниянын аты",
      cooperationType: "Кызматташтык",
      question: "Суроо",
      complaint: "Сунуш / Арыз",
      other: "Башка",
      yourMessage: "Кабарыңыз *",
      send: "Жиберүү",
      successMessage: "Кабарыңыз ийгиликтүү жиберилди! Биз жакын арада сиз менен байланышабыз.",
      faqTitle: "Көп берилүүчү",
      faqHighlight: "суроолор",
      faqSubtitle: "Сизди кызыктырган суроолорго жооптор",
      faq1Question: "Кантип өнөктөш болсо болот?",
      faq1Answer: "Жогорудагы форма аркылуу маалыматтарыңызды калтырыңыз. Биздин менеджер 24 саат ичинде сиз менен байланышат.",
      faq2Question: "Өнөктөштүк шарттары кандай?",
      faq2Answer: "Өнөктөштөргө атайын баалар, төлөмдү кийинкиге калтыруу жана бекер жеткирүү сунушталат.",
      faq3Question: "Буюмдарды көрүүгө болобу?",
      faq3Answer: "Ооба, биздин шоурумга келип, буюмдарды көрө аласыз.",
      faq4Question: "Техникалык колдоо кандай?",
      faq4Answer: "Биз 24/7 техникалык колдоо көрсөтөбүз. Биздин адистер кез келген көйгөйдө жардам беришет.",
      ctaTitle: "Келгиле, бирге иштейли!",
      ctaDesc: "100+ компания Skilmax менен кызматташат. Сиз да алардын катарына кошулуңуз!",
      ctaButton: "Өнөктөш болуу"
    },
    tg: {
      heroBadge: "✦ БО МО ТАМОС ГИРЕД ✦",
      heroTitle: "Бо мо",
      heroTitleHighlight: "тамос гиред",
      heroDescription: "Барои ҳар гуна савол, пешниҳод ё ҳамкорӣ ба мо муроҷиат кунед. Мо ба шумо кӯмак расониданро хушнудем!",
      customers: "Мизоҷон",
      satisfaction: "Қаноатмандӣ",
      support: "Дастгирӣ",
      regions: "Вилоятҳо",
      ourAddress: "Суроғаи",
      addressHighlight: "мо",
      address: "Суроға",
      phone: "Телефон",
      email: "Email",
      workingHours: "Соатҳои корӣ",
      addressText: "Шаҳри Тошканд, ноҳияи Чилонзор, кӯчаи Бунёдкор 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Ду - Шан: 9:00 - 19:00",
      workSunday: "Якшанбе: Рӯзи истироҳат",
      whyTitle: "Чаро",
      whyHighlight: "Skilmax?",
      whySubtitle: "6 сабаби интихоби мо",
      quality: "Кафолати сифат",
      qualityDesc: "Ҳамаи молҳои мо сертификатсия шудаанд ва 1 сол кафолат доранд",
      fastDelivery: "Расонидани тез",
      fastDeliveryDesc: "Дар саросари Ӯзбекистон дар 1-4 рӯз расонидан",
      bestPrices: "Арзонтарин нархҳо",
      bestPricesDesc: "Беҳтарин нархҳо бевосита аз истеҳсолкунандагон",
      professional: "Хизмати касбӣ",
      professionalDesc: "Мутахассисони соҳибихтисос ва дастгирии техникии 24/7",
      wideRange: "Ассортименти васеъ",
      wideRangeDesc: "100+ намуди молҳо ва аксессуарҳо",
      reliable: "Ҳамкории боэътимод",
      reliableDesc: "Ҳамкорӣ бо 100+ корхона ва ташкилот",
      ourPartners: "Ҳамкорони",
      partnersHighlight: "мо",
      partnersSubtitle: "Ҳамкорони боэътимоди мо",
      customerReviews: "Ақидаҳои",
      reviewsHighlight: "мизоҷон",
      reviewsSubtitle: "Онҳо дар бораи мо чӣ мегӯянд",
      cooperation: "Барои ҳамкорӣ муроҷиат кунед",
      cooperationDesc: "Бо ҳамкорӣ бо шумо шумо ба имтиёзҳои зерин ноил мешавед:",
      benefits1: "Нархҳои махсуси ҳамкорӣ",
      benefits2: "Расонидани ройгон",
      benefits3: "Имконияти пардохти дер",
      benefits4: "Менеҷери шахсӣ",
      benefits5: "Кӯмаки маркетингӣ",
      yourName: "Номи шумо *",
      emailAddress: "Суроғаи Email *",
      phoneNumber: "Рақами телефон *",
      companyName: "Номи ширкат",
      cooperationType: "Ҳамкорӣ",
      question: "Савол",
      complaint: "Пешниҳод / Шикоят",
      other: "Дигар",
      yourMessage: "Паёми шумо *",
      send: "Фиристодан",
      successMessage: "Паёми шумо бомуваффақият фиристода шуд! Мо ба наздикӣ бо шумо тамос хоҳем гирифт.",
      faqTitle: "Саволҳои",
      faqHighlight: "зуд-зуд",
      faqSubtitle: "Ҷавобҳо ба саволҳои шуморо ташвиш медиҳанд",
      faq1Question: "Чӣ тавр ҳамкор шудан мумкин?",
      faq1Answer: "Маълумоти худро дар формаи боло гузоред. Менеҷери мо дар давоми 24 соат бо шумо тамос мегирад.",
      faq2Question: "Шартҳои ҳамкорӣ чӣ гунаанд?",
      faq2Answer: "Ба ҳамкорони мо нархҳои махсус, пардохти дер ва расонидани ройгон пешниҳод карда мешавад.",
      faq3Question: "Оё молҳоро дидан мумкин аст?",
      faq3Answer: "Ҳа, шумо метавонед ба шоуруми мо ташриф оварда, молҳоро бинӣ бубинед.",
      faq4Question: "Дастгирии техникӣ чӣ гуна аст?",
      faq4Answer: "Мо дастгирии техникии 24/7 таъмин менамоем. Мутахассисони мо дар ҳалли ҳар гуна мушкилот кӯмак мерасонанд.",
      ctaTitle: "Биёед якҷоя кор кунем!",
      ctaDesc: "100+ ширкат бо Skilmax ҳамкорӣ мекунад. Шумо низ ба онҳо ҳамроҳ шавед!",
      ctaButton: "Ҳамкор шудан"
    },
    tr: {
      heroBadge: "✦ BİZİMLE İLETİŞİME GEÇİN ✦",
      heroTitle: "Bizimle",
      heroTitleHighlight: "iletişime geçin",
      heroDescription: "Her türlü soru, öneri veya işbirliği için bizimle iletişime geçin. Size yardımcı olmaktan mutluluk duyarız!",
      customers: "Müşteri",
      satisfaction: "Memnuniyet",
      support: "Destek",
      regions: "Bölge",
      ourAddress: "Adresimiz",
      addressHighlight: "",
      address: "Adres",
      phone: "Telefon",
      email: "E-posta",
      workingHours: "Çalışma Saatleri",
      addressText: "Taşkent şehri, Chilanzar ilçesi, Bunyodkor caddesi 123",
      phone1: "+998 (71) 123-45-67",
      phone2: "+998 (90) 123-45-67",
      email1: "info@skilmax.uz",
      email2: "support@skilmax.uz",
      workDays: "Pzt - Cmt: 9:00 - 19:00",
      workSunday: "Pazar: Tatil",
      whyTitle: "Neden",
      whyHighlight: "Skilmax?",
      whySubtitle: "Bizi seçmek için 6 neden",
      quality: "Kalite Garantisi",
      qualityDesc: "Tüm ürünlerimiz sertifikalıdır ve 1 yıl garantilidir",
      fastDelivery: "Hızlı Teslimat",
      fastDeliveryDesc: "Özbekistan genelinde 1-4 günde teslimat",
      bestPrices: "En İyi Fiyatlar",
      bestPricesDesc: "Üreticilerden en uygun fiyatlar",
      professional: "Profesyonel Hizmet",
      professionalDesc: "Nitelikli uzmanlar ve 7/24 teknik destek",
      wideRange: "Geniş Ürün Yelpazesi",
      wideRangeDesc: "100+ çeşit ürün ve aksesuar",
      reliable: "Güvenilir İşbirliği",
      reliableDesc: "100+ işletme ile işbirliği",
      ourPartners: "İş Ortaklarımız",
      partnersHighlight: "",
      partnersSubtitle: "Güvenilir iş ortaklarımız",
      customerReviews: "Müşteri",
      reviewsHighlight: "Yorumları",
      reviewsSubtitle: "Bizim hakkımızda ne diyorlar",
      cooperation: "İşbirliği İçin İletişime Geçin",
      cooperationDesc: "Bizimle işbirliği yaparak aşağıdaki avantajlara sahip olursunuz:",
      benefits1: "Özel işbirliği fiyatları",
      benefits2: "Ücretsiz teslimat",
      benefits3: "Ertelenmiş ödeme imkanı",
      benefits4: "Kişisel yönetici",
      benefits5: "Pazarlama desteği",
      yourName: "Adınız *",
      emailAddress: "E-posta adresi *",
      phoneNumber: "Telefon numarası *",
      companyName: "Şirket adı",
      cooperationType: "İşbirliği",
      question: "Soru",
      complaint: "Öneri / Şikayet",
      other: "Diğer",
      yourMessage: "Mesajınız *",
      send: "Gönder",
      successMessage: "Mesajınız başarıyla gönderildi! En kısa sürede sizinle iletişime geçeceğiz.",
      faqTitle: "Sık Sorulan",
      faqHighlight: "Sorular",
      faqSubtitle: "Sizi ilgilendiren sorulara yanıtlar",
      faq1Question: "Nasıl iş ortağı olabilirim?",
      faq1Answer: "Yukarıdaki form aracılığıyla bilgilerinizi bırakın. Yöneticimiz 24 saat içinde sizinle iletişime geçecektir.",
      faq2Question: "İşbirliği koşulları nelerdir?",
      faq2Answer: "İş ortaklarımıza özel fiyatlar, ertelenmiş ödeme ve ücretsiz teslimat sunulmaktadır.",
      faq3Question: "Ürünleri görebilir miyim?",
      faq3Answer: "Evet, showroom'umuzu ziyaret ederek ürünleri canlı olarak görebilirsiniz.",
      faq4Question: "Teknik destek nasıl?",
      faq4Answer: "7/24 teknik destek sağlıyoruz. Uzmanlarımız her türlü sorunda yardımcı olacaktır.",
      ctaTitle: "Birlikte çalışalım!",
      ctaDesc: "100+ şirket Skilmax ile işbirliği yapıyor. Siz de onlara katılın!",
      ctaButton: "İş ortağı ol"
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

  const stats = [
    { number: '5000+', label: t.customers, icon: '👥' },
    { number: '98%', label: t.satisfaction, icon: '⭐' },
    { number: '24/7', label: t.support, icon: '💬' },
    { number: '12+', label: t.regions, icon: '📍' }
  ]

  const reasons = [
    { icon: '🏆', title: t.quality, desc: t.qualityDesc, color: '#ff4444' },
    { icon: '🚀', title: t.fastDelivery, desc: t.fastDeliveryDesc, color: '#4caf50' },
    { icon: '💰', title: t.bestPrices, desc: t.bestPricesDesc, color: '#ff8844' },
    { icon: '🔧', title: t.professional, desc: t.professionalDesc, color: '#00bfff' },
    { icon: '📦', title: t.wideRange, desc: t.wideRangeDesc, color: '#9b59b6' },
    { icon: '🤝', title: t.reliable, desc: t.reliableDesc, color: '#e74c3c' }
  ]

  const partners = [
    { name: 'UzAuto Motors', logo: '🚗', type: 'Avto' },
    { name: 'Beeline Uzbekistan', logo: '📱', type: 'Telekom' },
    { name: 'Ucell', logo: '📞', type: 'Telekom' },
    { name: 'Humo', logo: '💳', type: 'Bank' },
    { name: 'Payme', logo: '💸', type: "To'lov" },
    { name: 'Click', logo: '🖱️', type: "To'lov" }
  ]

  const reviews = [
    { name: 'Shoxrux Karimov', position: 'UzAuto Motors', text: 'Skilmax bilan hamkorlik qilishdan mamnunmiz. Sifatli xizmat va tezkor yetkazib berish.', rating: 5, avatar: '👨‍💼' },
    { name: 'Madina Azimova', position: 'Beeline', text: 'Professional jamoa va yuqori sifatli mahsulotlar. Tavsiya qilaman!', rating: 5, avatar: '👩‍💼' },
    { name: 'Jasur Rahimov', position: 'Payme', text: 'Ishonchli hamkor. Barcha majburiyatlar o\'z vaqtida bajariladi.', rating: 5, avatar: '👨‍💻' }
  ]

  // Telegramga xabar yuborish funksiyasi
  const sendToTelegram = async (formData) => {
    const typeMap = {
      cooperation: t.cooperationType,
      question: t.question,
      complaint: t.complaint,
      other: t.other
    }
    
    const message = `
📋 *YANGI MUROJAAT!* 📋
━━━━━━━━━━━━━━━━
📌 *Tur:* ${typeMap[formData.type] || formData.type}
👤 *Ism:* ${formData.name}
✉️ *Email:* ${formData.email}
📞 *Telefon:* ${formData.phone}
🏢 *Kompaniya:* ${formData.company || "❌ kiritilmagan"}
━━━━━━━━━━━━━━━━
💬 *Xabar:*
${formData.message}
━━━━━━━━━━━━━━━━
⏰ *Vaqt:* ${new Date().toLocaleString()}
    `

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'Markdown'
        })
      })
      return response.ok
    } catch (error) {
      console.error('Telegram xatosi:', error)
      return false
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const success = await sendToTelegram(formData)
    
    setTimeout(() => {
      setLoading(false)
      if (success) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
          type: 'cooperation'
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        alert("Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.")
      }
    }, 1000)
  }

  return (
    <div className="kontaktlar-page">
      {/* Hero Section */}
      <div className="kontakt-hero">
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`hero-particle particle-${i}`}></div>
          ))}
        </div>
        <div className="kontakt-hero-content">
          <div className="hero-badge">{t.heroBadge}</div>
          <h1 className="hero-title">
            <span className="title-word">{t.heroTitle}</span>
            <span className="title-word highlight"> {t.heroTitleHighlight}</span>
          </h1>
          <p className="hero-description">{t.heroDescription}</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Info & Map Section */}
      <div className="contact-info-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <h2>{t.ourAddress} <span>{t.addressHighlight}</span></h2>
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <div className="info-text">
                    <h4>{t.address}</h4>
                    <p>{t.addressText}</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <div className="info-text">
                    <h4>{t.phone}</h4>
                    <p>{t.phone1}</p>
                    <p>{t.phone2}</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">✉️</div>
                  <div className="info-text">
                    <h4>{t.email}</h4>
                    <p>{t.email1}</p>
                    <p>{t.email2}</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">🕐</div>
                  <div className="info-text">
                    <h4>{t.workingHours}</h4>
                    <p>{t.workDays}</p>
                    <p>{t.workSunday}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="map-wrapper">
              <div className="map-container">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2997.907157523102!2d69.279485!3d41.299452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a1a6e8e8e8e8e8!2zVGFzaGtlbnQsIFV6YmVraXN0YW4!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Skilmax manzil"
                ></iframe>
                <div className="map-overlay"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="whyus-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.whyTitle} <span>{t.whyHighlight}</span></h2>
            <p>{t.whySubtitle}</p>
          </div>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="reason-icon" style={{ background: `${reason.color}20`, color: reason.color }}>
                  {reason.icon}
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.desc}</p>
                <div className="reason-glow" style={{ background: `radial-gradient(circle, ${reason.color}20, transparent)` }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div className="partners-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.ourPartners} <span>{t.partnersHighlight}</span></h2>
            <p>{t.partnersSubtitle}</p>
          </div>
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="partner-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="partner-logo">{partner.logo}</div>
                <div className="partner-name">{partner.name}</div>
                <div className="partner-type">{partner.type}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.customerReviews} <span>{t.reviewsHighlight}</span></h2>
            <p>{t.reviewsSubtitle}</p>
          </div>
          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="review-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="review-avatar">{review.avatar}</div>
                <div className="review-stars">
                  {'⭐'.repeat(review.rating)}
                </div>
                <p className="review-text">"{review.text}"</p>
                <h4 className="review-name">{review.name}</h4>
                <p className="review-position">{review.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cooperation Form Section */}
      <div className="cooperation-section">
        <div className="container">
          <div className="cooperation-wrapper">
            <div className="cooperation-content">
              <div className="cooperation-icon">🤝</div>
              <h3>{t.cooperation}</h3>
              <p>{t.cooperationDesc}</p>
              <ul className="cooperation-benefits">
                <li>✅ {t.benefits1}</li>
                <li>✅ {t.benefits2}</li>
                <li>✅ {t.benefits3}</li>
                <li>✅ {t.benefits4}</li>
                <li>✅ {t.benefits5}</li>
              </ul>
            </div>
            
            <form className="cooperation-form" onSubmit={handleSubmit}>
              {submitted && (
                <div className="success-message">
                  <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                  <span>{t.successMessage}</span>
                </div>
              )}
              <div className="form-group">
                <input 
                  type="text" 
                  name="name" 
                  placeholder={t.yourName} 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder={t.emailAddress} 
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder={t.phoneNumber} 
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <input 
                  type="text" 
                  name="company" 
                  placeholder={t.companyName} 
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <select name="type" value={formData.type} onChange={handleInputChange}>
                  <option value="cooperation">{t.cooperationType}</option>
                  <option value="question">{t.question}</option>
                  <option value="complaint">{t.complaint}</option>
                  <option value="other">{t.other}</option>
                </select>
              </div>
              <div className="form-group">
                <textarea 
                  name="message" 
                  placeholder={t.yourMessage} 
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <span className="loader"></span>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    {t.send}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.faqTitle} <span>{t.faqHighlight}</span></h2>
            <p>{t.faqSubtitle}</p>
          </div>
          <div className="faq-grid">
            <div className="faq-card">
              <div className="faq-question">🤝 {t.faq1Question}</div>
              <div className="faq-answer">{t.faq1Answer}</div>
            </div>
            <div className="faq-card">
              <div className="faq-question">💰 {t.faq2Question}</div>
              <div className="faq-answer">{t.faq2Answer}</div>
            </div>
            <div className="faq-card">
              <div className="faq-question">📦 {t.faq3Question}</div>
              <div className="faq-answer">{t.faq3Answer}</div>
            </div>
            <div className="faq-card">
              <div className="faq-question">🔧 {t.faq4Question}</div>
              <div className="faq-answer">{t.faq4Answer}</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="container">
          <div className="cta-wrapper">
            <div className="cta-content">
              <div className="cta-icon">🚀</div>
              <h3>{t.ctaTitle}</h3>
              <p>{t.ctaDesc}</p>
              <button className="cta-btn" onClick={() => document.querySelector('.cooperation-form')?.scrollIntoView({ behavior: 'smooth' })}>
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

export default Kontaktlar