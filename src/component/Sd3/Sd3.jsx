// Yetkazish.jsx - 8 til bilan va Telegram botga savollar yuborish
import React, { useState, useEffect } from 'react'
import './Sd3.css'

const Yetkazish = () => {
  const [selectedRegion, setSelectedRegion] = useState('toshkent')
  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [language, setLanguage] = useState('uz')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    question: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  // Telegram bot sozlamalari
  const TELEGRAM_BOT_TOKEN = "7442969242:AAEV926shu53YgtxGGxkO0-oHB6BzlsGJ4E"
  const TELEGRAM_CHAT_ID = "-1003901686921"

  // 8 ta til - Home3 bilan bir xil
  const translations = {
    uz: {
      heroBadge: "✦ TEZKOR YETKAZIB BERISH ✦",
      heroTitle: "Yetkazib",
      heroTitleHighlight: "Berish",
      heroDescription: "Butun O'zbekiston bo'ylab tezkor va ishonchli yetkazib berish xizmati",
      regions: "Viloyatlar",
      onTime: "O'z vaqtida",
      successful: "Muvaffaqiyatli yetkazib berish",
      whyTitle: "Nega",
      whyHighlight: "Skilmax?",
      whySubtitle: "Bizning afzalliklarimiz",
      freeDelivery: "Bepul yetkazib berish",
      freeDeliveryDesc: "Toshkent shahri bo'ylab 50 000 so'mdan yuqori buyurtmalarga",
      fastDelivery: "Tezkor yetkazib berish",
      fastDeliveryDesc: "Toshkentda 1-2 kun, viloyatlarda 2-4 kun",
      secureDelivery: "Xavfsiz yetkazib berish",
      secureDeliveryDesc: "Har bir buyurtma sug'urtalangan",
      premiumService: "Premium xizmat",
      premiumServiceDesc: "Maxsus qadoqlash va kuryer bilan yetkazib berish",
      deliveryTitle: "Yetkazib berish",
      deliveryHighlight: "hududlari",
      deliverySubtitle: "12 ta viloyat bo'ylab tezkor yetkazib berish",
      deliveryPrice: "Yetkazib berish narxi",
      selectedRegion: "Tanlangan hudud",
      free: "BEPUL",
      deliveryTime: "Yetkazib berish vaqti",
      howItWorks: "Qanday",
      howItWorksHighlight: "ishlaydi?",
      howItWorksSubtitle: "4 oddiy qadamda yetkazib berish",
      step1Title: "Buyurtma berish",
      step1Desc: "Sayt orqali mahsulotni tanlang va buyurtma bering",
      step2Title: "Tasdiqlash",
      step2Desc: "Operator siz bilan bog'lanib buyurtmani tasdiqlaydi",
      step3Title: "Yetkazib berish",
      step3Desc: "Kuryer buyurtmani manzilingizga yetkazib beradi",
      step4Title: "Qabul qilish",
      step4Desc: "Mahsulotni tekshirib, to'lovni amalga oshiring",
      questionTitle: "Savolingiz bormi?",
      questionDesc: "Yetkazib berish haqida barcha savollaringizga javob beramiz",
      askButton: "Savol berish",
      cancel: "Bekor qilish",
      send: "Yuborish",
      yourName: "Ismingiz",
      phoneNumber: "Telefon raqam",
      emailAddress: "Email manzil",
      writeQuestion: "Savolingizni yozing...",
      successMessage: "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.",
      faqTitle: "Ko'p so'raladigan",
      faqHighlight: "savollar",
      faqSubtitle: "Yetkazib berish haqida eng ko'p so'raladigan savollar",
      faq1Question: "Yetkazib berish necha kun davom etadi?",
      faq1Answer: "Toshkent shahri bo'ylab 1-2 kun, viloyatlarga 2-4 kun ichida yetkazib beriladi.",
      faq2Question: "Yetkazib berish qancha turadi?",
      faq2Answer: "Toshkent shahri bo'ylab 50 000 so'mdan yuqori buyurtmalarga BEPUL. Viloyatlar uchun narxlar 30 000 - 70 000 so'm oralig'ida.",
      faq3Question: "Mahsulotni qaytarish mumkinmi?",
      faq3Answer: "Ha, 14 kun ichida mahsulotni qaytarishingiz mumkin. Buning uchun support xizmatiga murojaat qiling.",
      faq4Question: "Yetkazib berish vaqtini kuzatish mumkinmi?",
      faq4Answer: "Ha, buyurtma berilgandan so'ng sizga SMS orqali yetkazib berish holati haqida ma'lumot yuboriladi.",
      ctaTitle: "Birinchi buyurtmangizga chegirma!",
      ctaDesc: "Telefon raqamingizni qoldiring va 10% chegirmaga ega bo'ling",
      ctaButton: "Yuborish",
      day: "kun",
      som: "so'm"
    },
    ru: {
      heroBadge: "✦ БЫСТРАЯ ДОСТАВКА ✦",
      heroTitle: "Доставка",
      heroTitleHighlight: "",
      heroDescription: "Быстрая и надежная доставка по всему Узбекистану",
      regions: "Регионов",
      onTime: "Вовремя",
      successful: "Успешных доставок",
      whyTitle: "Почему",
      whyHighlight: "Skilmax?",
      whySubtitle: "Наши преимущества",
      freeDelivery: "Бесплатная доставка",
      freeDeliveryDesc: "По Ташкенту при заказе от 50 000 сум",
      fastDelivery: "Быстрая доставка",
      fastDeliveryDesc: "В Ташкенте 1-2 дня, в регионах 2-4 дня",
      secureDelivery: "Безопасная доставка",
      secureDeliveryDesc: "Каждый заказ застрахован",
      premiumService: "Премиум сервис",
      premiumServiceDesc: "Специальная упаковка и доставка курьером",
      deliveryTitle: "Регионы",
      deliveryHighlight: "доставки",
      deliverySubtitle: "Быстрая доставка по 12 регионам",
      deliveryPrice: "Стоимость доставки",
      selectedRegion: "Выбранный регион",
      free: "БЕСПЛАТНО",
      deliveryTime: "Время доставки",
      howItWorks: "Как это",
      howItWorksHighlight: "работает?",
      howItWorksSubtitle: "Доставка в 4 простых шага",
      step1Title: "Заказ",
      step1Desc: "Выберите товар на сайте и оформите заказ",
      step2Title: "Подтверждение",
      step2Desc: "Оператор свяжется с вами для подтверждения",
      step3Title: "Доставка",
      step3Desc: "Курьер доставит заказ по вашему адресу",
      step4Title: "Получение",
      step4Desc: "Проверьте товар и оплатите",
      questionTitle: "Есть вопросы?",
      questionDesc: "Ответим на все ваши вопросы о доставке",
      askButton: "Задать вопрос",
      cancel: "Отмена",
      send: "Отправить",
      yourName: "Ваше имя",
      phoneNumber: "Номер телефона",
      emailAddress: "Email адрес",
      writeQuestion: "Напишите ваш вопрос...",
      successMessage: "Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.",
      faqTitle: "Часто задаваемые",
      faqHighlight: "вопросы",
      faqSubtitle: "Самые частые вопросы о доставке",
      faq1Question: "Сколько дней длится доставка?",
      faq1Answer: "По Ташкенту 1-2 дня, в регионы 2-4 дня.",
      faq2Question: "Сколько стоит доставка?",
      faq2Answer: "По Ташкенту при заказе от 50 000 сум - БЕСПЛАТНО. Цены на доставку в регионы: 30 000 - 70 000 сум.",
      faq3Question: "Можно ли вернуть товар?",
      faq3Answer: "Да, вы можете вернуть товар в течение 14 дней. Обратитесь в службу поддержки.",
      faq4Question: "Можно ли отследить доставку?",
      faq4Answer: "Да, после оформления заказа вы получите SMS с информацией о статусе доставки.",
      ctaTitle: "Скидка на первый заказ!",
      ctaDesc: "Оставьте номер телефона и получите скидку 10%",
      ctaButton: "Отправить",
      day: "дня",
      som: "сум"
    },
    en: {
      heroBadge: "✦ FAST DELIVERY ✦",
      heroTitle: "Delivery",
      heroTitleHighlight: "",
      heroDescription: "Fast and reliable delivery throughout Uzbekistan",
      regions: "Regions",
      onTime: "On time",
      successful: "Successful deliveries",
      whyTitle: "Why",
      whyHighlight: "Skilmax?",
      whySubtitle: "Our advantages",
      freeDelivery: "Free delivery",
      freeDeliveryDesc: "In Tashkent for orders over 50,000 sum",
      fastDelivery: "Fast delivery",
      fastDeliveryDesc: "1-2 days in Tashkent, 2-4 days in regions",
      secureDelivery: "Secure delivery",
      secureDeliveryDesc: "Every order is insured",
      premiumService: "Premium service",
      premiumServiceDesc: "Special packaging and courier delivery",
      deliveryTitle: "Delivery",
      deliveryHighlight: "Regions",
      deliverySubtitle: "Fast delivery to 12 regions",
      deliveryPrice: "Delivery price",
      selectedRegion: "Selected region",
      free: "FREE",
      deliveryTime: "Delivery time",
      howItWorks: "How it",
      howItWorksHighlight: "works?",
      howItWorksSubtitle: "Delivery in 4 simple steps",
      step1Title: "Order",
      step1Desc: "Select product and place order",
      step2Title: "Confirmation",
      step2Desc: "Operator confirms your order",
      step3Title: "Delivery",
      step3Desc: "Courier delivers to your address",
      step4Title: "Receive",
      step4Desc: "Check product and make payment",
      questionTitle: "Have questions?",
      questionDesc: "We will answer all your delivery questions",
      askButton: "Ask question",
      cancel: "Cancel",
      send: "Send",
      yourName: "Your name",
      phoneNumber: "Phone number",
      emailAddress: "Email address",
      writeQuestion: "Write your question...",
      successMessage: "Your message has been sent successfully! We will contact you soon.",
      faqTitle: "Frequently Asked",
      faqHighlight: "Questions",
      faqSubtitle: "Most common questions about delivery",
      faq1Question: "How long does delivery take?",
      faq1Answer: "1-2 days in Tashkent, 2-4 days in regions.",
      faq2Question: "How much does delivery cost?",
      faq2Answer: "Free in Tashkent for orders over 50,000 sum. Regional delivery: 30,000 - 70,000 sum.",
      faq3Question: "Can I return the product?",
      faq3Answer: "Yes, you can return the product within 14 days. Contact support service.",
      faq4Question: "Can I track delivery?",
      faq4Answer: "Yes, after placing an order you will receive SMS with delivery status.",
      ctaTitle: "Discount on first order!",
      ctaDesc: "Leave your phone number and get 10% discount",
      ctaButton: "Send",
      day: "days",
      som: "sum"
    },
    zh: {
      heroBadge: "✦ 快速配送 ✦",
      heroTitle: "配送",
      heroTitleHighlight: "",
      heroDescription: "乌兹别克斯坦全境快速可靠的配送服务",
      regions: "地区",
      onTime: "准时",
      successful: "成功配送",
      whyTitle: "为什么选择",
      whyHighlight: "Skilmax?",
      whySubtitle: "我们的优势",
      freeDelivery: "免费配送",
      freeDeliveryDesc: "塔什干地区订单满50,000苏姆",
      fastDelivery: "快速配送",
      fastDeliveryDesc: "塔什干1-2天，地区2-4天",
      secureDelivery: "安全配送",
      secureDeliveryDesc: "每笔订单都有保险",
      premiumService: "优质服务",
      premiumServiceDesc: "特殊包装和快递配送",
      deliveryTitle: "配送",
      deliveryHighlight: "区域",
      deliverySubtitle: "快速配送到12个地区",
      deliveryPrice: "配送价格",
      selectedRegion: "选定区域",
      free: "免费",
      deliveryTime: "配送时间",
      howItWorks: "如何",
      howItWorksHighlight: "运作？",
      howItWorksSubtitle: "4个简单步骤完成配送",
      step1Title: "下单",
      step1Desc: "选择产品并下单",
      step2Title: "确认",
      step2Desc: "运营商确认您的订单",
      step3Title: "配送",
      step3Desc: "快递员配送到您的地址",
      step4Title: "收货",
      step4Desc: "检查产品并付款",
      questionTitle: "有问题吗？",
      questionDesc: "我们会回答您所有关于配送的问题",
      askButton: "提问",
      cancel: "取消",
      send: "发送",
      yourName: "您的姓名",
      phoneNumber: "电话号码",
      emailAddress: "电子邮箱",
      writeQuestion: "写下您的问题...",
      successMessage: "您的消息已成功发送！我们会尽快与您联系。",
      faqTitle: "常见",
      faqHighlight: "问题",
      faqSubtitle: "关于配送最常见的问题",
      faq1Question: "配送需要多少天？",
      faq1Answer: "塔什干1-2天，地区2-4天。",
      faq2Question: "配送费用是多少？",
      faq2Answer: "塔什干订单满50,000苏姆免费。地区配送：30,000-70,000苏姆。",
      faq3Question: "可以退货吗？",
      faq3Answer: "可以，14天内可以退货。请联系客服。",
      faq4Question: "可以跟踪配送吗？",
      faq4Answer: "可以，下单后您将收到包含配送状态的短信。",
      ctaTitle: "首单优惠！",
      ctaDesc: "留下您的电话号码，享受10%折扣",
      ctaButton: "发送",
      day: "天",
      som: "苏姆"
    },
    kk: {
      heroBadge: "✦ ЖЫЛДАМ ЖЕТКІЗУ ✦",
      heroTitle: "Жеткізу",
      heroTitleHighlight: "",
      heroDescription: "Бүкіл Өзбекстан бойынша жылдам және сенімді жеткізу қызметі",
      regions: "Облыстар",
      onTime: "Уақытында",
      successful: "Сәтті жеткізу",
      whyTitle: "Неге",
      whyHighlight: "Skilmax?",
      whySubtitle: "Біздің артықшылықтарымыз",
      freeDelivery: "Тегін жеткізу",
      freeDeliveryDesc: "Ташкент бойынша 50 000 сомнан жоғары тапсырыстарға",
      fastDelivery: "Жылдам жеткізу",
      fastDeliveryDesc: "Ташкентте 1-2 күн, облыстарда 2-4 күн",
      secureDelivery: "Қауіпсіз жеткізу",
      secureDeliveryDesc: "Әрбір тапсырыс сақтандырылған",
      premiumService: "Премиум қызмет",
      premiumServiceDesc: "Арнайы орау және курьермен жеткізу",
      deliveryTitle: "Жеткізу",
      deliveryHighlight: "аймақтары",
      deliverySubtitle: "12 облыс бойынша жылдам жеткізу",
      deliveryPrice: "Жеткізу бағасы",
      selectedRegion: "Таңдалған аймақ",
      free: "ТЕГІН",
      deliveryTime: "Жеткізу уақыты",
      howItWorks: "Қалай",
      howItWorksHighlight: "жұмыс істейді?",
      howItWorksSubtitle: "4 қарапайым қадамда жеткізу",
      step1Title: "Тапсырыс беру",
      step1Desc: "Сайттан тауарды таңдап, тапсырыс беріңіз",
      step2Title: "Растау",
      step2Desc: "Оператор сізбен байланысып, тапсырысты растайды",
      step3Title: "Жеткізу",
      step3Desc: "Курьер тапсырысты мекенжайыңызға жеткізеді",
      step4Title: "Қабылдау",
      step4Desc: "Тауарды тексеріп, төлемді жүргізіңіз",
      questionTitle: "Сұрағыңыз бар ма?",
      questionDesc: "Жеткізу туралы барлық сұрақтарыңызға жауап береміз",
      askButton: "Сұрақ қою",
      cancel: "Болдырмау",
      send: "Жіберу",
      yourName: "Атыңыз",
      phoneNumber: "Телефон нөмірі",
      emailAddress: "Электрондық пошта",
      writeQuestion: "Сұрағыңызды жазыңыз...",
      successMessage: "Хабарламаңыз сәтті жіберілді! Біз сізбен жақын арада байланысамыз.",
      faqTitle: "Жиі қойылатын",
      faqHighlight: "сұрақтар",
      faqSubtitle: "Жеткізу туралы ең көп қойылатын сұрақтар",
      faq1Question: "Жеткізу неше күнге созылады?",
      faq1Answer: "Ташкент бойынша 1-2 күн, облыстарға 2-4 күн ішінде жеткізіледі.",
      faq2Question: "Жеткізу қанша тұрады?",
      faq2Answer: "Ташкент бойынша 50 000 сомнан жоғары тапсырыстарға ТЕГІН. Облыстарға бағалар 30 000 - 70 000 сом аралығында.",
      faq3Question: "Тауарды қайтаруға бола ма?",
      faq3Answer: "Иә, 14 күн ішінде тауарды қайтара аласыз. Ол үшін support қызметіне жүгініңіз.",
      faq4Question: "Жеткізу уақытын бақылауға бола ма?",
      faq4Answer: "Иә, тапсырыс берілгеннен кейін сізге SMS арқылы жеткізу жағдайы туралы ақпарат жіберіледі.",
      ctaTitle: "Бірінші тапсырысыңызға жеңілдік!",
      ctaDesc: "Телефон нөміріңізді қалдырыңыз және 10% жеңілдікке ие болыңыз",
      ctaButton: "Жіберу",
      day: "күн",
      som: "сом"
    },
    ky: {
      heroBadge: "✦ ТЕЗ ЖЕТКИРҮҮ ✦",
      heroTitle: "Жеткирүү",
      heroTitleHighlight: "",
      heroDescription: "Бүткүл Өзбекстан боюнча тез жана ишенимдүү жеткирүү кызматы",
      regions: "Облустар",
      onTime: "Өз убагында",
      successful: "Ийгиликтүү жеткирүү",
      whyTitle: "Эмне үчүн",
      whyHighlight: "Skilmax?",
      whySubtitle: "Биздин артыкчылыктарыбыз",
      freeDelivery: "Бекер жеткирүү",
      freeDeliveryDesc: "Ташкент боюнча 50 000 сомдон жогорку буйрутмаларга",
      fastDelivery: "Тез жеткирүү",
      fastDeliveryDesc: "Ташкентте 1-2 күн, облустарда 2-4 күн",
      secureDelivery: "Коопсуз жеткирүү",
      secureDeliveryDesc: "Ар бир буйрутма камсыздандырылган",
      premiumService: "Премиум кызмат",
      premiumServiceDesc: "Атайын ором жана курьер менен жеткирүү",
      deliveryTitle: "Жеткирүү",
      deliveryHighlight: "аймактары",
      deliverySubtitle: "12 облус боюнча тез жеткирүү",
      deliveryPrice: "Жеткирүү баасы",
      selectedRegion: "Тандалган аймак",
      free: "БЕКЕР",
      deliveryTime: "Жеткирүү убактысы",
      howItWorks: "Кантип",
      howItWorksHighlight: "иштейт?",
      howItWorksSubtitle: "4 жөнөкөй кадамда жеткирүү",
      step1Title: "Буйрутма берүү",
      step1Desc: "Сайттан товарды тандап, буйрутма бериңиз",
      step2Title: "Ырастоо",
      step2Desc: "Оператор сиз менен байланышып, буйрутманы ырастайт",
      step3Title: "Жеткирүү",
      step3Desc: "Курьер буйрутманы дарегиңизге жеткирет",
      step4Title: "Кабыл алуу",
      step4Desc: "Товарды текшерип, төлөмдү жүргүзүңүз",
      questionTitle: "Сурамыңыз барбы?",
      questionDesc: "Жеткирүү тууралуу бардык суроолоруңузга жооп беребиз",
      askButton: "Суроо берүү",
      cancel: "Жокко чыгаруу",
      send: "Жиберүү",
      yourName: "Атыңыз",
      phoneNumber: "Телефон номери",
      emailAddress: "Электрондук почта",
      writeQuestion: "Сурамыңызды жазыңыз...",
      successMessage: "Кабарыңыз ийгиликтүү жиберилди! Биз сиз менен жакын арада байланышабыз.",
      faqTitle: "Көп берилүүчү",
      faqHighlight: "суроолор",
      faqSubtitle: "Жеткирүү тууралуу эң көп берилүүчү суроолор",
      faq1Question: "Жеткирүү канча күнгө созулат?",
      faq1Answer: "Ташкент боюнча 1-2 күн, облустарга 2-4 күн ичинде жеткирилет.",
      faq2Question: "Жеткирүү канча турат?",
      faq2Answer: "Ташкент боюнча 50 000 сомдон жогорку буйрутмаларга БЕКЕР. Облустарга баалар 30 000 - 70 000 сом аралыгында.",
      faq3Question: "Товарды кайтарууга болобу?",
      faq3Answer: "Ооба, 14 күн ичинде товарды кайтара аласыз. Ал үчүн support кызматына кайрылыңыз.",
      faq4Question: "Жеткирүү убактысын көзөмөлдөөгө болобу?",
      faq4Answer: "Ооба, буйрутма берилгенден кийин сизге SMS аркылуу жеткирүү абалы жөнүндө маалымат жиберилет.",
      ctaTitle: "Биринчи буйрутмаңызга арзандатуу!",
      ctaDesc: "Телефон номериңизди калтырыңыз жана 10% арзандатууга ээ болуңуз",
      ctaButton: "Жиберүү",
      day: "күн",
      som: "сом"
    },
    tg: {
      heroBadge: "✦ РАСОНИДАНИ ТЕЗ ✦",
      heroTitle: "Расонидан",
      heroTitleHighlight: "",
      heroDescription: "Дар саросари Ӯзбекистон расонидани тез ва боэътимод",
      regions: "Вилоятҳо",
      onTime: "Сарвақт",
      successful: "Расонидани муваффақиятнок",
      whyTitle: "Чаро",
      whyHighlight: "Skilmax?",
      whySubtitle: "Афзалиятҳои мо",
      freeDelivery: "Расонидани ройгон",
      freeDeliveryDesc: "Дар шаҳри Тошканд барои фармоишҳои аз 50 000 сом зиёд",
      fastDelivery: "Расонидани тез",
      fastDeliveryDesc: "Дар Тошканд 1-2 рӯз, дар вилоятҳо 2-4 рӯз",
      secureDelivery: "Расонидани бехатар",
      secureDeliveryDesc: "Ҳар як фармоиш суғурта шудааст",
      premiumService: "Хизмати премиум",
      premiumServiceDesc: "Бастабандии махсус ва расонидани курьер",
      deliveryTitle: "Минтақаҳои",
      deliveryHighlight: "расонидан",
      deliverySubtitle: "Расонидани тез ба 12 вилоят",
      deliveryPrice: "Нархи расонидан",
      selectedRegion: "Минтақаи интихобшуда",
      free: "РОЙГОН",
      deliveryTime: "Вақти расонидан",
      howItWorks: "Чӣ тавр",
      howItWorksHighlight: "кор мекунад?",
      howItWorksSubtitle: "Расонидан дар 4 қадами оддӣ",
      step1Title: "Фармоиш додан",
      step1Desc: "Молро дар сайти интихоб кунед ва фармоиш диҳед",
      step2Title: "Тасдиқ",
      step2Desc: "Оператор бо шумо тамос гирифта, фармоишро тасдиқ мекунад",
      step3Title: "Расонидан",
      step3Desc: "Курьер фармоишро ба суроғаи шумо мерасонад",
      step4Title: "Қабул кардан",
      step4Desc: "Молро санҷед ва пардохтро анҷом диҳед",
      questionTitle: "Савол доред?",
      questionDesc: "Ба ҳамаи саволҳои шумо дар бораи расонидан ҷавоб медиҳем",
      askButton: "Савол додан",
      cancel: "Бекор кардан",
      send: "Фиристодан",
      yourName: "Номи шумо",
      phoneNumber: "Рақами телефон",
      emailAddress: "Суроғаи Email",
      writeQuestion: "Саволи худро нависед...",
      successMessage: "Паёми шумо бомуваффақият фиристода шуд! Мо ба наздикӣ бо шумо тамос хоҳем гирифт.",
      faqTitle: "Саволҳои",
      faqHighlight: "зуд-зуд",
      faqSubtitle: "Саволҳои бештар додашаванда дар бораи расонидан",
      faq1Question: "Расонидан чанд рӯз давом мекунад?",
      faq1Answer: "Дар шаҳри Тошканд 1-2 рӯз, ба вилоятҳо 2-4 рӯз дарун мерасонанд.",
      faq2Question: "Расонидан чӣ қадар арзиш дорад?",
      faq2Answer: "Дар Тошканд барои фармоишҳои аз 50 000 сом зиёд РОЙГОН. Ба вилоятҳо нархҳо 30 000 - 70 000 сом.",
      faq3Question: "Оё молро баргардонидан мумкин аст?",
      faq3Answer: "Ҳа, дар давоми 14 рӯз шумо метавонед молро баргардонед. Барои ин ба хизмати дастгирӣ муроҷиат кунед.",
      faq4Question: "Оё вақти расониданро назорат кардан мумкин аст?",
      faq4Answer: "Ҳа, пас аз фармоиш додан ба шумо SMS тавассути маълумот дар бораи вазъи расонидан фиристода мешавад.",
      ctaTitle: "Тахфиф ба фармоиши аввал!",
      ctaDesc: "Рақами телефони худро гузоред ва ба 10% тахфиф ноил шавед",
      ctaButton: "Фиристодан",
      day: "рӯз",
      som: "сом"
    },
    tr: {
      heroBadge: "✦ HIZLI TESLİMAT ✦",
      heroTitle: "Teslimat",
      heroTitleHighlight: "",
      heroDescription: "Özbekistan genelinde hızlı ve güvenilir teslimat hizmeti",
      regions: "Bölge",
      onTime: "Zamanında",
      successful: "Başarılı teslimat",
      whyTitle: "Neden",
      whyHighlight: "Skilmax?",
      whySubtitle: "Avantajlarımız",
      freeDelivery: "Ücretsiz teslimat",
      freeDeliveryDesc: "Taşkent'te 50.000 som üzeri siparişlere",
      fastDelivery: "Hızlı teslimat",
      fastDeliveryDesc: "Taşkent'te 1-2 gün, bölgelerde 2-4 gün",
      secureDelivery: "Güvenli teslimat",
      secureDeliveryDesc: "Her sipariş sigortalıdır",
      premiumService: "Premium hizmet",
      premiumServiceDesc: "Özel paketleme ve kurye ile teslimat",
      deliveryTitle: "Teslimat",
      deliveryHighlight: "Bölgeleri",
      deliverySubtitle: "12 bölgeye hızlı teslimat",
      deliveryPrice: "Teslimat ücreti",
      selectedRegion: "Seçilen bölge",
      free: "ÜCRETSİZ",
      deliveryTime: "Teslimat süresi",
      howItWorks: "Nasıl",
      howItWorksHighlight: "çalışır?",
      howItWorksSubtitle: "4 basit adımda teslimat",
      step1Title: "Sipariş",
      step1Desc: "Ürünü seçin ve sipariş verin",
      step2Title: "Onay",
      step2Desc: "Operatör siparişinizi onaylar",
      step3Title: "Teslimat",
      step3Desc: "Kurye adresinize teslim eder",
      step4Title: "Teslim Alma",
      step4Desc: "Ürünü kontrol edin ve ödemeyi yapın",
      questionTitle: "Sorunuz mu var?",
      questionDesc: "Teslimatla ilgili tüm sorularınızı cevaplayacağız",
      askButton: "Soru Sor",
      cancel: "İptal",
      send: "Gönder",
      yourName: "Adınız",
      phoneNumber: "Telefon numarası",
      emailAddress: "E-posta adresi",
      writeQuestion: "Sorunuzu yazın...",
      successMessage: "Mesajınız başarıyla gönderildi! En kısa sürede sizinle iletişime geçeceğiz.",
      faqTitle: "Sık Sorulan",
      faqHighlight: "Sorular",
      faqSubtitle: "Teslimatla ilgili en çok sorulan sorular",
      faq1Question: "Teslimat kaç gün sürer?",
      faq1Answer: "Taşkent'te 1-2 gün, bölgelere 2-4 gün içinde teslim edilir.",
      faq2Question: "Teslimat ne kadar?",
      faq2Answer: "Taşkent'te 50.000 som üzeri siparişlere ÜCRETSİZ. Bölgelere ücretler 30.000 - 70.000 som arasında.",
      faq3Question: "Ürün iade edilebilir mi?",
      faq3Answer: "Evet, 14 gün içinde ürünü iade edebilirsiniz. Bunun için destek hizmetine başvurun.",
      faq4Question: "Teslimat takip edilebilir mi?",
      faq4Answer: "Evet, sipariş verdikten sonra size SMS ile teslimat durumu hakkında bilgi gönderilir.",
      ctaTitle: "İlk siparişinize indirim!",
      ctaDesc: "Telefon numaranızı bırakın ve %10 indirim kazanın",
      ctaButton: "Gönder",
      day: "gün",
      som: "som"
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

  const regions = [
    { id: 'toshkent', name: 'Toshkent shahri', price: '0', icon: '🏙️', time: `1-2 ${t.day}` },
    { id: 'toshkent_vil', name: 'Toshkent viloyati', price: '30,000', icon: '🏘️', time: `1-2 ${t.day}` },
    { id: 'samarqand', name: 'Samarqand', price: '50,000', icon: '🏛️', time: `2-3 ${t.day}` },
    { id: 'buxoro', name: 'Buxoro', price: '50,000', icon: '🕌', time: `2-3 ${t.day}` },
    { id: 'andijon', name: 'Andijon', price: '45,000', icon: '🍎', time: `2-3 ${t.day}` },
    { id: 'namangan', name: 'Namangan', price: '45,000', icon: '🏞️', time: `2-3 ${t.day}` },
    { id: 'fargona', name: "Farg'ona", price: '45,000', icon: '🏭', time: `2-3 ${t.day}` },
    { id: 'qashqadaryo', name: 'Qashqadaryo', price: '60,000', icon: '🏔️', time: `3-4 ${t.day}` },
    { id: 'surxondaryo', name: 'Surxondaryo', price: '65,000', icon: '🌄', time: `3-4 ${t.day}` },
    { id: 'xorazm', name: 'Xorazm', price: '70,000', icon: '🏜️', time: `3-4 ${t.day}` },
    { id: 'navoiy', name: 'Navoiy', price: '55,000', icon: '⛏️', time: `2-3 ${t.day}` },
    { id: 'jizzax', name: 'Jizzax', price: '40,000', icon: '🏞️', time: `2-3 ${t.day}` }
  ]

  const deliveryFeatures = [
    { icon: '🚚', title: t.freeDelivery, desc: t.freeDeliveryDesc },
    { icon: '⚡', title: t.fastDelivery, desc: t.fastDeliveryDesc },
    { icon: '🔒', title: t.secureDelivery, desc: t.secureDeliveryDesc },
    { icon: '💎', title: t.premiumService, desc: t.premiumServiceDesc }
  ]

  // Telegramga xabar yuborish funksiyasi
  const sendToTelegram = async (formData) => {
    const message = `
❓ *YANGI SAVOL!* ❓
━━━━━━━━━━━━━━━━
👤 *Ism:* ${formData.name}
📞 *Telefon:* ${formData.phone}
✉️ *Email:* ${formData.email || "❌ kiritilmagan"}
━━━━━━━━━━━━━━━━
💬 *Savol:*
${formData.question}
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

  const handleSubmitQuestion = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const success = await sendToTelegram(formData)
    
    setTimeout(() => {
      setLoading(false)
      if (success) {
        setSubmitted(true)
        setFormData({ name: '', phone: '', email: '', question: '' })
        setTimeout(() => {
          setSubmitted(false)
          setShowQuestionForm(false)
        }, 3000)
      } else {
        alert("Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.")
      }
    }, 1000)
  }

  const selectedRegionData = regions.find(r => r.id === selectedRegion)

  return (
    <div className="delivery-page">
      {/* Hero Section */}
      <div className="delivery-hero">
        <div className="hero-bg-animation"></div>
        <div className="delivery-hero-content">
          <div className="hero-badge">{t.heroBadge}</div>
          <h1 className="hero-title">
            <span className="title-word">{t.heroTitle}</span>
            <span className="title-word highlight"> {t.heroTitleHighlight}</span>
          </h1>
          <p className="hero-description">{t.heroDescription}</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">12+</span>
              <span className="stat-label">{t.regions}</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">{t.onTime}</span>
            </div>
            <div className="stat">
              <span className="stat-number">5000+</span>
              <span className="stat-label">{t.successful}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.whyTitle} <span>{t.whyHighlight}</span></h2>
            <p>{t.whySubtitle}</p>
          </div>
          <div className="features-grid">
            {deliveryFeatures.map((feature, index) => (
              <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Region Selection Section */}
      <div className="region-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.deliveryTitle} <span>{t.deliveryHighlight}</span></h2>
            <p>{t.deliverySubtitle}</p>
          </div>
          
          <div className="region-grid">
            {regions.map((region, index) => (
              <div 
                key={region.id}
                className={`region-card ${selectedRegion === region.id ? 'selected' : ''}`}
                onClick={() => setSelectedRegion(region.id)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="region-icon">{region.icon}</div>
                <div className="region-info">
                  <h4>{region.name}</h4>
                  <div className="region-details">
                    <span className="region-time">⏱️ {region.time}</span>
                    <span className="region-price">💰 {region.price === '0' ? t.free : `${region.price} ${t.som}`}</span>
                  </div>
                </div>
                {selectedRegion === region.id && (
                  <div className="region-check">✓</div>
                )}
              </div>
            ))}
          </div>

          {/* Delivery Calculator */}
          <div className="delivery-calculator">
            <div className="calculator-content">
              <div className="calculator-icon">📦</div>
              <div className="calculator-info">
                <h3>{t.deliveryPrice}</h3>
                <p>{t.selectedRegion}: <strong>{selectedRegionData?.name}</strong></p>
                <div className="price-display">
                  <span className="price-label">{t.deliveryPrice}:</span>
                  <span className="price-value">
                    {selectedRegionData?.price === '0' ? t.free : `${selectedRegionData?.price} ${t.som}`}
                  </span>
                </div>
                <div className="delivery-time">
                  <span>⏱️ {t.deliveryTime}: {selectedRegionData?.time}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="howitworks-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.howItWorks} <span>{t.howItWorksHighlight}</span></h2>
            <p>{t.howItWorksSubtitle}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">🛒</div>
              <h4>{t.step1Title}</h4>
              <p>{t.step1Desc}</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">📞</div>
              <h4>{t.step2Title}</h4>
              <p>{t.step2Desc}</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">🚚</div>
              <h4>{t.step3Title}</h4>
              <p>{t.step3Desc}</p>
            </div>
            <div className="step-card">
              <div className="step-number">04</div>
              <div className="step-icon">✅</div>
              <h4>{t.step4Title}</h4>
              <p>{t.step4Desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Form Section */}
      <div className="question-section">
        <div className="container">
          <div className="question-wrapper">
            <div className="question-content">
              <div className="question-icon">❓</div>
              <h3>{t.questionTitle}</h3>
              <p>{t.questionDesc}</p>
            </div>
            
            {!showQuestionForm ? (
              <button className="ask-btn" onClick={() => setShowQuestionForm(true)}>
                {t.askButton}
                <svg viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            ) : (
              <form className="question-form" onSubmit={handleSubmitQuestion}>
                {submitted && (
                  <div className="success-message">
                    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                    <span>{t.successMessage}</span>
                  </div>
                )}
                <div className="form-row">
                  <input 
                    type="text" 
                    name="name" 
                    placeholder={t.yourName} 
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder={t.phoneNumber} 
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-row">
                  <input 
                    type="email" 
                    name="email" 
                    placeholder={t.emailAddress} 
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <textarea 
                  name="question" 
                  placeholder={t.writeQuestion} 
                  rows="3"
                  value={formData.question}
                  onChange={handleInputChange}
                  required
                ></textarea>
                <div className="form-buttons">
                  <button type="button" className="cancel-btn" onClick={() => setShowQuestionForm(false)}>
                    {t.cancel}
                  </button>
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
                </div>
              </form>
            )}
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
              <div className="faq-question">🚚 {t.faq1Question}</div>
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
              <div className="faq-question">🕐 {t.faq4Question}</div>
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
              <div className="cta-icon">🎁</div>
              <h3>{t.ctaTitle}</h3>
              <p>{t.ctaDesc}</p>
              <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                <input type="tel" placeholder="+998 xx xxx xx xx" />
                <button type="submit">{t.ctaButton}</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Yetkazish