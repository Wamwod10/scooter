import { useState, useEffect, useRef } from "react";
import './Sd8.css'

const COLORS = {
  bg: "#0a0a0a",
  bg2: "#0f0f0f",
  bg3: "#141414",
  red: "#ff4444",
  red2: "#cc0000",
  redGlow: "rgba(255,68,68,0.15)",
  white: "#ffffff",
  gray: "#888888",
  gray2: "#333333",
  gray3: "#1a1a1a",
  card: "#111111",
};

// 8 ta til - TO'LIQ TARJIMALAR
const translations = {
  uz: {
    heroBadge: "⚡ ELEKTR SKOOTER DUNYOSI",
    heroTitle1: "Shahar bo'ylab erkin uchib yur",
    heroTitle2: "Elektr skooter — kelajak transport",
    heroTitle3: "100km gacha — bitta zaryad",
    heroTitle4: "Tez, qulay va ekologik",
    heroDesc: "Eng zamonaviy elektr skooterlar — tezlik, uzoq masofa va stil bir joyda.",
    heroBtnGame: "🎮 O'YIN O'YNA",
    heroBtnCatalog: "🛴 Katalog",
    statsCustomers: "Mijozlar",
    statsRange: "Diapazon",
    statsSpeed: "Tezlik",
    statsRating: "Reyting",
    catalogBadge: "— KATALOG —",
    catalogTitle: "BIZNING",
    catalogTitleRed: "SKOOTERLAR",
    catalogSubtitle: "Kartani bosib teskari tomoni bilan tanishing",
    moreInfo: "👆 Ko'proq ma'lumot uchun bos",
    features: "XUSUSIYATLAR",
    featuresList: "IMKONIYATLAR",
    orderBtn: "🛒 BUYURTMA BERISH",
    speed: "Tezlik",
    range: "Diapazon",
    charge: "Zaryad",
    weight: "Og'irlik",
    price: "Narx",
    turboX1: "TURBO X1",
    turboDesc: "Shahar uchun eng mashhur model. Yengil, tez va uzoq masofa.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Professional foydalanuvchilar uchun. Maksimal tezlik va quvvat.",
    ecoMini: "ECO MINI",
    ecoDesc: "Yosh va talabalar uchun ideal. Arzon va ishonchli tanlov.",
    sportGt: "SPORT GT",
    sportDesc: "Sport haydovchilar uchun. Eng kuchli va eng tezkor model.",
    gamesBadge: "— O'YINLAR —",
    gamesTitle: "O'YNA &",
    gamesTitleRed: "BONUS YUTIB OL",
    totalBonus: "Jami bonus",
    gameReaction: "REAKSIYA",
    gameReactionDesc: "Tezlikni sinab ko'r",
    gameCharge: "ZARYAD",
    gameChargeDesc: "Skooter zaryadla",
    gameTapSpeed: "TAP SPEED",
    gameTapSpeedDesc: "Eng tez bosuvchi kim?",
    gameQuiz: "VIKTORINA",
    gameQuizDesc: "Bilimingni tekshir",
    reactionDesc: "Yashil bo'lganda BOSING! Tez bo'lsang bonus yutasan!",
    reactionStart: "🟢 BOSHLASH",
    reactionWait: "🔴 KUTISH...",
    reactionGo: "⚡ BOS!!!",
    reactionResult1: "🏆 AJOYIB!",
    reactionResult2: "⚡ YAXSHI!",
    reactionResult3: "💪 HARAKAT QIL!",
    reactionBest: "Eng yaxshi",
    reactionAgain: "QAYTA",
    chargeDesc: "Tugmani bosib ushlab tur — 100% ga yetkazgin!",
    chargeFull: "🎉 ZARYAD TO'LDI!",
    chargeLost: "💔 Batareya quridi!",
    chargeAgain: "QAYTA URINISH",
    chargeButton: "🔋 BOSIB USHLA",
    charging: "⚡ ZARYADLANMOQDA...",
    tapDesc: "5 soniyada imkon qadar ko'p marta BOS!",
    tapStart: "🏁 BOSHLASH",
    tapResult1: "🔥 LEGEND!",
    tapResult2: "⚡ PRO!",
    tapResult3: "💪 YAXSHI!",
    quizBonus1: "🏆 PERFECT! +200 bonus!",
    quizBonus2: "🎯 Yaxshi! +100 bonus!",
    quizBonus3: "📚 +25 bonus. Ko'proq o'rgangin!",
    quizPerfect: "MUKAMMAL natija!",
    quizGood: "Yaxshi bilasiz!",
    quizLearn: "Ko'proq o'rganing!",
    quizAgain: "QAYTA O'YNAISH",
    reviewsBadge: "— MIJOZLAR FIKRI —",
    reviewsTitle: "REAL",
    reviewsTitleRed: "SHARHLAR",
    reviewsRating: "500+ sharh",
    featuresBadge: "— NIMA UCHUN BIZ —",
    featuresTitle: "BIZNING",
    featuresTitleRed: "USTUNLIKLARIMIZ",
    featureSpeed: "Super Tezlik",
    featureSpeedDesc: "60 km/h gacha tezlashib, shahar ko'chalarida ozod harakatlan.",
    featureRange: "Uzoq Diapazon",
    featureRangeDesc: "Bitta zaryad bilan 150 km gacha bosib o'tish imkoni.",
    featureSafety: "Xavfsizlik",
    featureSafetyDesc: "ABS tormoz tizimi, LED yorug'lik, aks ettiruvchi elementlar.",
    featureApp: "Smart App",
    featureAppDesc: "Telefoningiz orqali skooterni nazorat qiling.",
    featureEco: "Ekologik",
    featureEcoDesc: "0 emissiya, 0 karbon. Atrof-muhitni sevamiz.",
    featureWarranty: "Kafolatli Xizmat",
    featureWarrantyDesc: "2 yil kafolat + bepul texnik ko'rik.",
    ctaTitle: "BUGUN",
    ctaTitleRed: "BUYURTMA BERING",
    ctaDesc: "Birinchi 50 ta buyurtmaga — bepul shlem + 1 yil kafolat!",
    ctaPhone: "📞 ALOQA",
    ctaTelegram: "💬 Telegram",
    q1: "Elektr skooterning asosiy afzalligi nima?",
    q1Opt1: "Benzin iste'mol qilmaydi",
    q1Opt2: "Tezroq uchadi",
    q1Opt3: "Suv ostida ishlaydi",
    q1Opt4: "Ovoz chiqaradi",
    q2: "Zaryad qilish qancha vaqt ketadi?",
    q2Opt1: "10 daqiqa",
    q2Opt2: "1 soat",
    q2Opt3: "2-6 soat",
    q2Opt4: "24 soat",
    q3: "Skooter tormozini qachon tekshirish kerak?",
    q3Opt1: "Yiliga bir marta",
    q3Opt2: "Har oyda",
    q3Opt3: "Har safar minishdan oldin",
    q3Opt4: "Hech qachon",
    q4: "Maksimal tezlik qanday bo'lishi xavfsiz?",
    q4Opt1: "100 km/h",
    q4Opt2: "60 km/h",
    q4Opt3: "25-30 km/h",
    q4Opt4: "5 km/h",
    q5: "Skooter akkumulyatori qanday ishlaydi?",
    q5Opt1: "Benzin bilan",
    q5Opt2: "Quyosh bilan",
    q5Opt3: "Litiy-ion texnologiyasi",
    q5Opt4: "Havo bilan",
    // Features uchun qo'shimcha
    featureSpeed1: "60 km/h gacha tezlashib",
    featureRange1: "150 km gacha masofa",
    featureSafety1: "ABS tormoz tizimi",
    featureApp1: "Telefon orqali boshqaruv",
    featureEco1: "0 emissiya, 0 karbon",
    featureWarranty1: "2 yil kafolat",
    // Scooter feature'lar
    scooterFeature1_1: "LED chiroqlar",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS tracking",
    scooterFeature1_4: "Qo'shaloq tormoz",
    scooterFeature2_1: "Smart display",
    scooterFeature2_2: "App boshqaruv",
    scooterFeature2_3: "Amortizator",
    scooterFeature2_4: "Su'v o'tkazmas",
    scooterFeature3_1: "Yengil korpus",
    scooterFeature3_2: "USB zaryadlash",
    scooterFeature3_3: "Buklanuvchi",
    scooterFeature3_4: "Xavfsizlik qulfi",
    scooterFeature4_1: "Sport rejimi",
    scooterFeature4_2: "Turbo akseleratsiya",
    scooterFeature4_3: "Race display",
    scooterFeature4_4: "Premium tormoz",
  },
  ru: {
    heroBadge: "⚡ МИР ЭЛЕКТРОСАМОКАТОВ",
    heroTitle1: "Свободно летай по городу",
    heroTitle2: "Электросамокат — транспорт будущего",
    heroTitle3: "До 100 км — один заряд",
    heroTitle4: "Быстро, удобно и экологично",
    heroDesc: "Самые современные электросамокаты — скорость, дальность и стиль в одном месте.",
    heroBtnGame: "🎮 ИГРАТЬ",
    heroBtnCatalog: "🛴 Каталог",
    statsCustomers: "Клиентов",
    statsRange: "Дальность",
    statsSpeed: "Скорость",
    statsRating: "Рейтинг",
    catalogBadge: "— КАТАЛОГ —",
    catalogTitle: "НАШИ",
    catalogTitleRed: "САМОКАТЫ",
    catalogSubtitle: "Нажми на карту, чтобы увидеть обратную сторону",
    moreInfo: "👆 Нажми для подробностей",
    features: "ХАРАКТЕРИСТИКИ",
    featuresList: "ВОЗМОЖНОСТИ",
    orderBtn: "🛒 ЗАКАЗАТЬ",
    speed: "Скорость",
    range: "Дальность",
    charge: "Зарядка",
    weight: "Вес",
    price: "Цена",
    turboX1: "TURBO X1",
    turboDesc: "Самая популярная модель для города. Легкая, быстрая и дальнобойная.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Для профессиональных пользователей. Максимальная скорость и мощность.",
    ecoMini: "ECO MINI",
    ecoDesc: "Идеально для молодежи и студентов. Доступный и надежный выбор.",
    sportGt: "SPORT GT",
    sportDesc: "Для спортивных гонщиков. Самая мощная и быстрая модель.",
    gamesBadge: "— ИГРЫ —",
    gamesTitle: "ИГРАЙ И",
    gamesTitleRed: "ПОЛУЧАЙ БОНУСЫ",
    totalBonus: "Всего бонусов",
    gameReaction: "РЕАКЦИЯ",
    gameReactionDesc: "Проверь скорость",
    gameCharge: "ЗАРЯДКА",
    gameChargeDesc: "Заряди самокат",
    gameTapSpeed: "TAP SPEED",
    gameTapSpeedDesc: "Кто быстрее нажимает?",
    gameQuiz: "ВИКТОРИНА",
    gameQuizDesc: "Проверь знания",
    reactionDesc: "НАЖМИ когда станет зеленым! Получишь бонус за скорость!",
    reactionStart: "🟢 СТАРТ",
    reactionWait: "🔴 ЖДИ...",
    reactionGo: "⚡ ЖМИ!!!",
    reactionResult1: "🏆 ВЕЛИКОЛЕПНО!",
    reactionResult2: "⚡ ХОРОШО!",
    reactionResult3: "💪 ПОПРОБУЙ ЕЩЕ!",
    reactionBest: "Лучший результат",
    reactionAgain: "СНОВА",
    chargeDesc: "Зажми и удерживай — добейся 100%!",
    chargeFull: "🎉 ЗАРЯД ПОЛНЫЙ!",
    chargeLost: "💔 Батарея разрядилась!",
    chargeAgain: "ПОПРОБОВАТЬ СНОВА",
    chargeButton: "🔋 ЗАЖМИ И ДЕРЖИ",
    charging: "⚡ ЗАРЯЖАЕТСЯ...",
    tapDesc: "НАЖИМАЙ как можно чаще за 5 секунд!",
    tapStart: "🏁 СТАРТ",
    tapResult1: "🔥 ЛЕГЕНДА!",
    tapResult2: "⚡ ПРОФИ!",
    tapResult3: "💪 ХОРОШО!",
    quizBonus1: "🏆 ИДЕАЛЬНО! +200 бонусов!",
    quizBonus2: "🎯 Хорошо! +100 бонусов!",
    quizBonus3: "📚 +25 бонусов. Учи больше!",
    quizPerfect: "ИДЕАЛЬНЫЙ результат!",
    quizGood: "Хорошие знания!",
    quizLearn: "Учись больше!",
    quizAgain: "ИГРАТЬ СНОВА",
    reviewsBadge: "— ОТЗЫВЫ КЛИЕНТОВ —",
    reviewsTitle: "РЕАЛЬНЫЕ",
    reviewsTitleRed: "ОТЗЫВЫ",
    reviewsRating: "500+ отзывов",
    featuresBadge: "— ПОЧЕМУ МЫ —",
    featuresTitle: "НАШИ",
    featuresTitleRed: "ПРЕИМУЩЕСТВА",
    featureSpeed: "Супер Скорость",
    featureSpeedDesc: "Разгон до 60 км/ч, свободное передвижение по городу.",
    featureRange: "Большой запас хода",
    featureRangeDesc: "До 150 км на одном заряде.",
    featureSafety: "Безопасность",
    featureSafetyDesc: "ABS тормозная система, LED свет, светоотражающие элементы.",
    featureApp: "Умное приложение",
    featureAppDesc: "Управляй самокатом через телефон.",
    featureEco: "Экологичность",
    featureEcoDesc: "0 выбросов, 0 углекислого газа.",
    featureWarranty: "Гарантийное обслуживание",
    featureWarrantyDesc: "2 года гарантии + бесплатное техобслуживание.",
    ctaTitle: "ЗАКАЖИ",
    ctaTitleRed: "СЕГОДНЯ",
    ctaDesc: "Первым 50 заказам — бесплатный шлем + 1 год гарантии!",
    ctaPhone: "📞 СВЯЗАТЬСЯ",
    ctaTelegram: "💬 Telegram",
    q1: "В чем главное преимущество электросамоката?",
    q1Opt1: "Не потребляет бензин",
    q1Opt2: "Летает быстрее",
    q1Opt3: "Работает под водой",
    q1Opt4: "Издает звук",
    q2: "Сколько времени занимает зарядка?",
    q2Opt1: "10 минут",
    q2Opt2: "1 час",
    q2Opt3: "2-6 часов",
    q2Opt4: "24 часа",
    q3: "Когда нужно проверять тормоза самоката?",
    q3Opt1: "Раз в год",
    q3Opt2: "Каждый месяц",
    q3Opt3: "Перед каждой поездкой",
    q3Opt4: "Никогда",
    q4: "Какая максимальная скорость безопасна?",
    q4Opt1: "100 км/ч",
    q4Opt2: "60 км/ч",
    q4Opt3: "25-30 км/ч",
    q4Opt4: "5 км/ч",
    q5: "Как работает аккумулятор самоката?",
    q5Opt1: "На бензине",
    q5Opt2: "На солнце",
    q5Opt3: "Литий-ионная технология",
    q5Opt4: "На воздухе",
    featureSpeed1: "Разгон до 60 км/ч",
    featureRange1: "До 150 км",
    featureSafety1: "ABS тормозная система",
    featureApp1: "Управление через телефон",
    featureEco1: "0 выбросов",
    featureWarranty1: "2 года гарантии",
    scooterFeature1_1: "LED фары",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS трекинг",
    scooterFeature1_4: "Двойной тормоз",
    scooterFeature2_1: "Умный дисплей",
    scooterFeature2_2: "Управление через приложение",
    scooterFeature2_3: "Амортизатор",
    scooterFeature2_4: "Водонепроницаемый",
    scooterFeature3_1: "Легкий корпус",
    scooterFeature3_2: "USB зарядка",
    scooterFeature3_3: "Складной",
    scooterFeature3_4: "Замок безопасности",
    scooterFeature4_1: "Спортивный режим",
    scooterFeature4_2: "Турбо ускорение",
    scooterFeature4_3: "Гоночный дисплей",
    scooterFeature4_4: "Премиум тормоз",
  },
  en: {
    heroBadge: "⚡ ELECTRIC SCOOTER WORLD",
    heroTitle1: "Fly freely around the city",
    heroTitle2: "Electric scooter — future of transport",
    heroTitle3: "Up to 100km — one charge",
    heroTitle4: "Fast, comfortable and eco-friendly",
    heroDesc: "The most modern electric scooters — speed, range and style in one place.",
    heroBtnGame: "🎮 PLAY GAME",
    heroBtnCatalog: "🛴 Catalog",
    statsCustomers: "Customers",
    statsRange: "Range",
    statsSpeed: "Speed",
    statsRating: "Rating",
    catalogBadge: "— CATALOG —",
    catalogTitle: "OUR",
    catalogTitleRed: "SCOOTERS",
    catalogSubtitle: "Tap card to see the back side",
    moreInfo: "👆 Tap for more info",
    features: "SPECS",
    featuresList: "FEATURES",
    orderBtn: "🛒 ORDER NOW",
    speed: "Speed",
    range: "Range",
    charge: "Charge",
    weight: "Weight",
    price: "Price",
    turboX1: "TURBO X1",
    turboDesc: "The most popular model for the city. Light, fast and long-range.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "For professional users. Maximum speed and power.",
    ecoMini: "ECO MINI",
    ecoDesc: "Ideal for youth and students. Affordable and reliable choice.",
    sportGt: "SPORT GT",
    sportDesc: "For sports riders. The most powerful and fastest model.",
    gamesBadge: "— GAMES —",
    gamesTitle: "PLAY &",
    gamesTitleRed: "GET BONUSES",
    totalBonus: "Total bonus",
    gameReaction: "REACTION",
    gameReactionDesc: "Test your speed",
    gameCharge: "CHARGE",
    gameChargeDesc: "Charge the scooter",
    gameTapSpeed: "TAP SPEED",
    gameTapSpeedDesc: "Who taps fastest?",
    gameQuiz: "QUIZ",
    gameQuizDesc: "Test your knowledge",
    reactionDesc: "CLICK when it turns GREEN! Get bonus for speed!",
    reactionStart: "🟢 START",
    reactionWait: "🔴 WAIT...",
    reactionGo: "⚡ CLICK!!!",
    reactionResult1: "🏆 AMAZING!",
    reactionResult2: "⚡ GOOD!",
    reactionResult3: "💪 TRY AGAIN!",
    reactionBest: "Best record",
    reactionAgain: "AGAIN",
    chargeDesc: "Press and hold — reach 100%!",
    chargeFull: "🎉 FULL CHARGE!",
    chargeLost: "💔 Battery dead!",
    chargeAgain: "TRY AGAIN",
    chargeButton: "🔋 PRESS AND HOLD",
    charging: "⚡ CHARGING...",
    tapDesc: "TAP as many times as you can in 5 seconds!",
    tapStart: "🏁 START",
    tapResult1: "🔥 LEGEND!",
    tapResult2: "⚡ PRO!",
    tapResult3: "💪 GOOD!",
    quizBonus1: "🏆 PERFECT! +200 bonus!",
    quizBonus2: "🎯 Good! +100 bonus!",
    quizBonus3: "📚 +25 bonus. Learn more!",
    quizPerfect: "PERFECT result!",
    quizGood: "Good knowledge!",
    quizLearn: "Learn more!",
    quizAgain: "PLAY AGAIN",
    reviewsBadge: "— CUSTOMER REVIEWS —",
    reviewsTitle: "REAL",
    reviewsTitleRed: "REVIEWS",
    reviewsRating: "500+ reviews",
    featuresBadge: "— WHY US —",
    featuresTitle: "OUR",
    featuresTitleRed: "ADVANTAGES",
    featureSpeed: "Super Speed",
    featureSpeedDesc: "Accelerates up to 60 km/h, free movement around the city.",
    featureRange: "Long Range",
    featureRangeDesc: "Up to 150 km on a single charge.",
    featureSafety: "Safety",
    featureSafetyDesc: "ABS brake system, LED light, reflective elements.",
    featureApp: "Smart App",
    featureAppDesc: "Control your scooter via phone.",
    featureEco: "Eco-friendly",
    featureEcoDesc: "0 emissions, 0 carbon. Help make our city cleaner.",
    featureWarranty: "Warranty Service",
    featureWarrantyDesc: "2 years warranty + free maintenance.",
    ctaTitle: "ORDER",
    ctaTitleRed: "TODAY",
    ctaDesc: "First 50 orders — free helmet + 1 year warranty!",
    ctaPhone: "📞 CONTACT",
    ctaTelegram: "💬 Telegram",
    q1: "What is the main advantage of an electric scooter?",
    q1Opt1: "Doesn't consume gasoline",
    q1Opt2: "Flies faster",
    q1Opt3: "Works underwater",
    q1Opt4: "Makes sound",
    q2: "How long does charging take?",
    q2Opt1: "10 minutes",
    q2Opt2: "1 hour",
    q2Opt3: "2-6 hours",
    q2Opt4: "24 hours",
    q3: "When should you check scooter brakes?",
    q3Opt1: "Once a year",
    q3Opt2: "Every month",
    q3Opt3: "Before every ride",
    q3Opt4: "Never",
    q4: "What maximum speed is safe?",
    q4Opt1: "100 km/h",
    q4Opt2: "60 km/h",
    q4Opt3: "25-30 km/h",
    q4Opt4: "5 km/h",
    q5: "How does the scooter battery work?",
    q5Opt1: "With gasoline",
    q5Opt2: "With sun",
    q5Opt3: "Lithium-ion technology",
    q5Opt4: "With air",
    featureSpeed1: "Accelerates up to 60 km/h",
    featureRange1: "Up to 150 km",
    featureSafety1: "ABS brake system",
    featureApp1: "Control via phone",
    featureEco1: "0 emissions",
    featureWarranty1: "2 years warranty",
    scooterFeature1_1: "LED Lights",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS Tracking",
    scooterFeature1_4: "Dual Brakes",
    scooterFeature2_1: "Smart Display",
    scooterFeature2_2: "App Control",
    scooterFeature2_3: "Shock Absorber",
    scooterFeature2_4: "Waterproof",
    scooterFeature3_1: "Light Frame",
    scooterFeature3_2: "USB Charging",
    scooterFeature3_3: "Foldable",
    scooterFeature3_4: "Security Lock",
    scooterFeature4_1: "Sport Mode",
    scooterFeature4_2: "Turbo Acceleration",
    scooterFeature4_3: "Race Display",
    scooterFeature4_4: "Premium Brakes",
  },
  zh: {
    heroBadge: "⚡ 电动滑板车世界",
    heroTitle1: "在城市中自由飞行",
    heroTitle2: "电动滑板车 — 未来交通工具",
    heroTitle3: "续航100公里 — 一次充电",
    heroTitle4: "快速、舒适、环保",
    heroDesc: "最现代的电动滑板车 — 速度、续航和风格集于一身。",
    heroBtnGame: "🎮 玩游戏",
    heroBtnCatalog: "🛴 目录",
    statsCustomers: "客户",
    statsRange: "续航",
    statsSpeed: "速度",
    statsRating: "评分",
    catalogBadge: "— 目录 —",
    catalogTitle: "我们的",
    catalogTitleRed: "滑板车",
    catalogSubtitle: "点击卡片查看背面",
    moreInfo: "👆 点击了解更多",
    features: "规格",
    featuresList: "功能",
    orderBtn: "🛒 立即订购",
    speed: "速度",
    range: "续航",
    charge: "充电",
    weight: "重量",
    price: "价格",
    turboX1: "TURBO X1",
    turboDesc: "最受欢迎的城市车型。轻便、快速、续航长。",
    ultraPro: "ULTRA PRO",
    ultraDesc: "适合专业用户。最大速度和功率。",
    ecoMini: "ECO MINI",
    ecoDesc: "适合青少年和学生。经济实惠且可靠。",
    sportGt: "SPORT GT",
    sportDesc: "适合运动骑手。最强大、最快的车型。",
    gamesBadge: "— 游戏 —",
    gamesTitle: "玩游戏",
    gamesTitleRed: "赢奖金",
    totalBonus: "总奖金",
    gameReaction: "反应速度",
    gameReactionDesc: "测试你的速度",
    gameCharge: "充电",
    gameChargeDesc: "给滑板车充电",
    gameTapSpeed: "点击速度",
    gameTapSpeedDesc: "谁点击最快？",
    gameQuiz: "测验",
    gameQuizDesc: "测试你的知识",
    reactionDesc: "变绿时点击！快速获得奖金！",
    reactionStart: "🟢 开始",
    reactionWait: "🔴 等待...",
    reactionGo: "⚡ 点击!!!",
    reactionResult1: "🏆 太棒了！",
    reactionResult2: "⚡ 很好！",
    reactionResult3: "💪 再试一次！",
    reactionBest: "最好成绩",
    reactionAgain: "再试",
    chargeDesc: "按住按钮 — 达到100%！",
    chargeFull: "🎉 充电完成！",
    chargeLost: "💔 电池耗尽！",
    chargeAgain: "再试一次",
    chargeButton: "🔋 按住",
    charging: "⚡ 充电中...",
    tapDesc: "5秒内尽可能多次点击！",
    tapStart: "🏁 开始",
    tapResult1: "🔥 传奇！",
    tapResult2: "⚡ 专业！",
    tapResult3: "💪 很好！",
    quizBonus1: "🏆 完美！+200奖金！",
    quizBonus2: "🎯 很好！+100奖金！",
    quizBonus3: "📚 +25奖金。多学习！",
    quizPerfect: "完美结果！",
    quizGood: "知识很好！",
    quizLearn: "多学习！",
    quizAgain: "再玩一次",
    reviewsBadge: "— 客户评价 —",
    reviewsTitle: "真实",
    reviewsTitleRed: "评价",
    reviewsRating: "500+ 评价",
    featuresBadge: "— 为什么选择我们 —",
    featuresTitle: "我们的",
    featuresTitleRed: "优势",
    featureSpeed: "超快速度",
    featureSpeedDesc: "加速至60公里/小时，在城市中自由穿梭。",
    featureRange: "长续航",
    featureRangeDesc: "一次充电可达150公里。",
    featureSafety: "安全",
    featureSafetyDesc: "ABS刹车系统、LED灯、反光元素。",
    featureApp: "智能应用",
    featureAppDesc: "通过手机控制滑板车。",
    featureEco: "环保",
    featureEcoDesc: "0排放，0碳。",
    featureWarranty: "保修服务",
    featureWarrantyDesc: "2年保修 + 免费维护。",
    ctaTitle: "今天",
    ctaTitleRed: "订购",
    ctaDesc: "前50个订单 — 免费头盔 + 1年保修！",
    ctaPhone: "📞 联系",
    ctaTelegram: "💬 Telegram",
    q1: "电动滑板车的主要优势是什么？",
    q1Opt1: "不消耗汽油",
    q1Opt2: "飞得更快",
    q1Opt3: "在水下工作",
    q1Opt4: "发出声音",
    q2: "充电需要多长时间？",
    q2Opt1: "10分钟",
    q2Opt2: "1小时",
    q2Opt3: "2-6小时",
    q2Opt4: "24小时",
    q3: "什么时候应该检查滑板车刹车？",
    q3Opt1: "每年一次",
    q3Opt2: "每月一次",
    q3Opt3: "每次骑行前",
    q3Opt4: "从不",
    q4: "什么最大速度是安全的？",
    q4Opt1: "100公里/小时",
    q4Opt2: "60公里/小时",
    q4Opt3: "25-30公里/小时",
    q4Opt4: "5公里/小时",
    q5: "滑板车电池如何工作？",
    q5Opt1: "用汽油",
    q5Opt2: "用太阳能",
    q5Opt3: "锂离子技术",
    q5Opt4: "用空气",
    featureSpeed1: "加速至60公里/小时",
    featureRange1: "可达150公里",
    featureSafety1: "ABS刹车系统",
    featureApp1: "手机控制",
    featureEco1: "0排放",
    featureWarranty1: "2年保修",
    scooterFeature1_1: "LED灯",
    scooterFeature1_2: "蓝牙",
    scooterFeature1_3: "GPS追踪",
    scooterFeature1_4: "双刹车",
    scooterFeature2_1: "智能显示屏",
    scooterFeature2_2: "应用控制",
    scooterFeature2_3: "减震器",
    scooterFeature2_4: "防水",
    scooterFeature3_1: "轻量化框架",
    scooterFeature3_2: "USB充电",
    scooterFeature3_3: "可折叠",
    scooterFeature3_4: "安全锁",
    scooterFeature4_1: "运动模式",
    scooterFeature4_2: "涡轮加速",
    scooterFeature4_3: "赛车显示屏",
    scooterFeature4_4: "高级刹车",
  },
  kk: {
    heroBadge: "⚡ ЭЛЕКТР СКУТЕР ӘЛЕМІ",
    heroTitle1: "Қала бойымен еркін ұш",
    heroTitle2: "Электр скутер — болашақ көлігі",
    heroTitle3: "100 км дейін — бір заряд",
    heroTitle4: "Жылдам, ыңғайлы және экологиялық",
    heroDesc: "Ең заманауи электр скутерлер — жылдамдық, қашықтық және стиль бір жерде.",
    heroBtnGame: "🎮 ОЙЫН ОЙНА",
    heroBtnCatalog: "🛴 Каталог",
    statsCustomers: "Клиенттер",
    statsRange: "Қашықтық",
    statsSpeed: "Жылдамдық",
    statsRating: "Рейтинг",
    catalogBadge: "— КАТАЛОГ —",
    catalogTitle: "БІЗДІҢ",
    catalogTitleRed: "СКУТЕРЛЕР",
    catalogSubtitle: "Картаны басып, артқы жағын көріңіз",
    moreInfo: "👆 Толығырақ ақпарат үшін басыңыз",
    features: "СИПАТТАМАЛАР",
    featuresList: "МҮМКІНДІКТЕР",
    orderBtn: "🛒 ТАПСЫРЫС",
    speed: "Жылдамдық",
    range: "Қашықтық",
    charge: "Заряд",
    weight: "Салмақ",
    price: "Баға",
    turboX1: "TURBO X1",
    turboDesc: "Қала үшін ең танымал модель. Жеңіл, жылдам және ұзақ жүреді.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Кәсіби пайдаланушылар үшін. Максималды жылдамдық пен қуат.",
    ecoMini: "ECO MINI",
    ecoDesc: "Жастар мен студенттерге арналған. Қолжетімді және сенімді таңдау.",
    sportGt: "SPORT GT",
    sportDesc: "Спорт жүргізушілері үшін. Ең қуатты және жылдам модель.",
    gamesBadge: "— ОЙЫНДАР —",
    gamesTitle: "ОЙНА ЖӘНЕ",
    gamesTitleRed: "БОНУС АЛ",
    totalBonus: "Барлық бонус",
    gameReaction: "РЕАКЦИЯ",
    gameReactionDesc: "Жылдамдықты тексер",
    gameCharge: "ЗАРЯДТАУ",
    gameChargeDesc: "Скутерді зарядта",
    gameTapSpeed: "ТАП ЖЫЛДАМДЫҒЫ",
    gameTapSpeedDesc: "Кім тез басады?",
    gameQuiz: "ВИКТОРИНА",
    gameQuizDesc: "Біліміңді тексер",
    reactionDesc: "ЖАСЫЛ болғанда БАС! Жылдам бассаң бонус аласың!",
    reactionStart: "🟢 БАСТАУ",
    reactionWait: "🔴 КҮТ...",
    reactionGo: "⚡ БАС!!!",
    reactionResult1: "🏆 КЕРЕМЕТ!",
    reactionResult2: "⚡ ЖАҚСЫ!",
    reactionResult3: "💪 ҚАЙТА БАҚ!",
    reactionBest: "Ең жақсы",
    reactionAgain: "ҚАЙТА",
    chargeDesc: "Түймені басып тұр — 100% жеткіз!",
    chargeFull: "🎉 ЗАРЯД ТОЛДЫ!",
    chargeLost: "💔 Батарея таусылды!",
    chargeAgain: "ҚАЙТА УМЫТ",
    chargeButton: "🔋 БАСЫП ТҰР",
    charging: "⚡ ЗАРЯДТАЛУДА...",
    tapDesc: "5 секундта мүмкіндігінше көп БАС!",
    tapStart: "🏁 БАСТАУ",
    tapResult1: "🔥 АҢЫЗ!",
    tapResult2: "⚡ ПРО!",
    tapResult3: "💪 ЖАҚСЫ!",
    quizBonus1: "🏆 КЕМЕЛ! +200 бонус!",
    quizBonus2: "🎯 Жақсы! +100 бонус!",
    quizBonus3: "📚 +25 бонус. Көбірек оқы!",
    quizPerfect: "КЕМЕЛ нәтиже!",
    quizGood: "Жақсы білесің!",
    quizLearn: "Көбірек оқы!",
    quizAgain: "ҚАЙТА ОЙНАУ",
    reviewsBadge: "— КЛИЕНТТЕР ПІКІРІ —",
    reviewsTitle: "НАҚТЫ",
    reviewsTitleRed: "ПІКІРЛЕР",
    reviewsRating: "500+ пікір",
    featuresBadge: "— НЕГЕ БІЗ —",
    featuresTitle: "БІЗДІҢ",
    featuresTitleRed: "АРТЫҚШЫЛЫҚТАР",
    featureSpeed: "Супер Жылдамдық",
    featureSpeedDesc: "60 км/сағ дейін үдеу, қала бойымен еркін қозғалу.",
    featureRange: "Ұзақ Қашықтық",
    featureRangeDesc: "Бір зарядта 150 км дейін.",
    featureSafety: "Қауіпсіздік",
    featureSafetyDesc: "ABS тежегіш жүйесі, LED жарығы, шағылыстырғыш элементтер.",
    featureApp: "Ақылды Қосымша",
    featureAppDesc: "Скутерді телефон арқылы басқар.",
    featureEco: "Экологиялық",
    featureEcoDesc: "0 шығарынды, 0 көміртегі.",
    featureWarranty: "Кепілдік Қызметі",
    featureWarrantyDesc: "2 жыл кепілдік + тегін техникалық қызмет көрсету.",
    ctaTitle: "БҮГІН",
    ctaTitleRed: "ТАПСЫРЫС",
    ctaDesc: "Алғашқы 50 тапсырысқа — тегін дулыға + 1 жыл кепілдік!",
    ctaPhone: "📞 БАЙЛАНЫС",
    ctaTelegram: "💬 Telegram",
    q1: "Электр скутердің басты артықшылығы?",
    q1Opt1: "Бензин жұмсамайды",
    q1Opt2: "Тезірек ұшады",
    q1Opt3: "Су астында жұмыс істейді",
    q1Opt4: "Дыбыс шығарады",
    q2: "Зарядтау қанша уақыт алады?",
    q2Opt1: "10 минут",
    q2Opt2: "1 сағат",
    q2Opt3: "2-6 сағат",
    q2Opt4: "24 сағат",
    q3: "Скутер тежегішін қашан тексеру керек?",
    q3Opt1: "Жылына бір рет",
    q3Opt2: "Ай сайын",
    q3Opt3: "Әр жүру алдында",
    q3Opt4: "Ешқашан",
    q4: "Қандай максималды жылдамдық қауіпсіз?",
    q4Opt1: "100 км/сағ",
    q4Opt2: "60 км/сағ",
    q4Opt3: "25-30 км/сағ",
    q4Opt4: "5 км/сағ",
    q5: "Скутер аккумуляторы қалай жұмыс істейді?",
    q5Opt1: "Бензинмен",
    q5Opt2: "Күнмен",
    q5Opt3: "Литий-ион технологиясы",
    q5Opt4: "Ауамен",
    featureSpeed1: "60 км/сағ дейін үдеу",
    featureRange1: "150 км дейін",
    featureSafety1: "ABS тежегіш жүйесі",
    featureApp1: "Телефон арқылы басқару",
    featureEco1: "0 шығарынды",
    featureWarranty1: "2 жыл кепілдік",
    scooterFeature1_1: "LED шамдар",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS бақылау",
    scooterFeature1_4: "Қос тежегіш",
    scooterFeature2_1: "Ақылды дисплей",
    scooterFeature2_2: "Қосымша арқылы басқару",
    scooterFeature2_3: "Амортизатор",
    scooterFeature2_4: "Су өткізбейтін",
    scooterFeature3_1: "Жеңіл корпус",
    scooterFeature3_2: "USB зарядтау",
    scooterFeature3_3: "Бүктемелі",
    scooterFeature3_4: "Құлыптау",
    scooterFeature4_1: "Спорт режимі",
    scooterFeature4_2: "Турбо үдеу",
    scooterFeature4_3: "Жарыс дисплейі",
    scooterFeature4_4: "Премиум тежегіш",
  },
  ky: {
    heroBadge: "⚡ ЭЛЕКТР СКУТЕР ДҮЙНӨСҮ",
    heroTitle1: "Шаар боюнча эркин уч",
    heroTitle2: "Электр скутер — келечектин транспорту",
    heroTitle3: "100 км чейин — бир заряд",
    heroTitle4: "Тез, ыңгайлуу жана экологиялык",
    heroDesc: "Эң заманбап электр скутерлер — ылдамдык, аралык жана стиль бир жерде.",
    heroBtnGame: "🎮 ОЙНО",
    heroBtnCatalog: "🛴 Каталог",
    statsCustomers: "Кардарлар",
    statsRange: "Аралык",
    statsSpeed: "Ылдамдык",
    statsRating: "Рейтинг",
    catalogBadge: "— КАТАЛОГ —",
    catalogTitle: "БИЗДИН",
    catalogTitleRed: "СКУТЕРЛЕР",
    catalogSubtitle: "Картаны басып, арткы жагын көрүңүз",
    moreInfo: "👆 Көбүрөөк маалымат үчүн басыңыз",
    features: "МҮНӨЗДӨМӨЛӨР",
    featuresList: "МҮМКҮНЧҮЛҮКТӨР",
    orderBtn: "🛒 ЗАКАЗ БЕРҮҮ",
    speed: "Ылдамдык",
    range: "Аралык",
    charge: "Заряд",
    weight: "Салмак",
    price: "Баасы",
    turboX1: "TURBO X1",
    turboDesc: "Шаар үчүн эң популярдуу модель. Жеңил, тез жана алыска жүрөт.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Кесипкөй колдонуучулар үчүн. Максималдуу ылдамдык жана кубат.",
    ecoMini: "ECO MINI",
    ecoDesc: "Жаштар жана студенттер үчүн идеалдуу. Жеткиликтүү жана ишенимдүү тандоо.",
    sportGt: "SPORT GT",
    sportDesc: "Спорт айдоочулар үчүн. Эң кубаттуу жана тез модель.",
    gamesBadge: "— ОЮНДАР —",
    gamesTitle: "ОЙНО ЖАНА",
    gamesTitleRed: "БОНУС АЛ",
    totalBonus: "Жалпы бонус",
    gameReaction: "РЕАКЦИЯ",
    gameReactionDesc: "Тездикти текшер",
    gameCharge: "ЗАРЯДДОО",
    gameChargeDesc: "Скутерди зарядда",
    gameTapSpeed: "ТАП ТЕЗДИГИ",
    gameTapSpeedDesc: "Ким тез басат?",
    gameQuiz: "ВИКТОРИНА",
    gameQuizDesc: "Билимиңди текшер",
    reactionDesc: "ЖАШЫЛ болгондо БАС! Тез бассаң бонус аласың!",
    reactionStart: "🟢 БАШТОО",
    reactionWait: "🔴 КҮТ...",
    reactionGo: "⚡ БАС!!!",
    reactionResult1: "🏆 СООЛУК!",
    reactionResult2: "⚡ ЖАКШЫ!",
    reactionResult3: "💪 ДАГЫ БАКЫР!",
    reactionBest: "Эң жакшы",
    reactionAgain: "ДАГЫ",
    chargeDesc: "Баскычты басып тур — 100% жеткиз!",
    chargeFull: "🎉 ЗАРЯД ТОЛДУ!",
    chargeLost: "💔 Батарея бүттү!",
    chargeAgain: "ДАГЫ АРАКЕТ",
    chargeButton: "🔋 БАСЫП ТУР",
    charging: "⚡ ЗАРЯДДАЛУУДА...",
    tapDesc: "5 секундда мүмкүн болушунча көп БАС!",
    tapStart: "🏁 БАШТОО",
    tapResult1: "🔥 УЛАМ!",
    tapResult2: "⚡ ПРО!",
    tapResult3: "💪 ЖАКШЫ!",
    quizBonus1: "🏆 КЕМЕЛ! +200 бонус!",
    quizBonus2: "🎯 Жакшы! +100 бонус!",
    quizBonus3: "📚 +25 бонус. Көбүрөөк оку!",
    quizPerfect: "КЕМЕЛ натыйжа!",
    quizGood: "Жакшы билесиң!",
    quizLearn: "Көбүрөөк оку!",
    quizAgain: "ДАГЫ ОЙНОО",
    reviewsBadge: "— КАРДАРЛАР ПИКИРИ —",
    reviewsTitle: "ЧЫНЫГЫ",
    reviewsTitleRed: "ПИКИРЛЕР",
    reviewsRating: "500+ пикир",
    featuresBadge: "— ЭМНЕ ҮЧҮН БИЗ —",
    featuresTitle: "БИЗДИН",
    featuresTitleRed: "АРТЫКЧЫЛЫКТАР",
    featureSpeed: "Супер Ылдамдык",
    featureSpeedDesc: "60 км/саат чейин ылдамдатуу, шаар боюнча эркин жүрүү.",
    featureRange: "Узак Аралык",
    featureRangeDesc: "Бир зарядда 150 км чейин.",
    featureSafety: "Коопсуздук",
    featureSafetyDesc: "ABS тормоз системасы, LED жарыгы, чагылдыргыч элементтер.",
    featureApp: "Акылдуу Колдонмо",
    featureAppDesc: "Скутерди телефон аркылуу башкар.",
    featureEco: "Экологиялык",
    featureEcoDesc: "0 чыгарынды, 0 көмүртек.",
    featureWarranty: "Кепилдик Кызмат",
    featureWarrantyDesc: "2 жыл кепилдик + акысыз техникалык тейлөө.",
    ctaTitle: "БҮГҮН",
    ctaTitleRed: "ЗАКАЗ БЕР",
    ctaDesc: "Алгачкы 50 заказга — акысыз дубалга + 1 жыл кепилдик!",
    ctaPhone: "📞 БАЙЛАНЫШ",
    ctaTelegram: "💬 Telegram",
    q1: "Электр скутердин башкы артыкчылыгы эмне?",
    q1Opt1: "Бензин колдонбойт",
    q1Opt2: "Тез учпайт",
    q1Opt3: "Суу астында иштейт",
    q1Opt4: "Үн чыгарат",
    q2: "Заряддоо канча убакыт алат?",
    q2Opt1: "10 мүнөт",
    q2Opt2: "1 саат",
    q2Opt3: "2-6 саат",
    q2Opt4: "24 саат",
    q3: "Скутер тормозун качан текшерүү керек?",
    q3Opt1: "Жылына бир жолу",
    q3Opt2: "Ай сайын",
    q3Opt3: "Ар бир жүрүү алдында",
    q3Opt4: "Эч качан",
    q4: "Кандай максималдуу ылдамдык коопсуз?",
    q4Opt1: "100 км/саат",
    q4Opt2: "60 км/саат",
    q4Opt3: "25-30 км/саат",
    q4Opt4: "5 км/саат",
    q5: "Скутер батареясы кантип иштейт?",
    q5Opt1: "Бензин менен",
    q5Opt2: "Күн менен",
    q5Opt3: "Литий-ион технологиясы",
    q5Opt4: "Аба менен",
    featureSpeed1: "60 км/саат чейин ылдамдатуу",
    featureRange1: "150 км чейин",
    featureSafety1: "ABS тормоз системасы",
    featureApp1: "Телефон аркылуу башкаруу",
    featureEco1: "0 чыгарынды",
    featureWarranty1: "2 жыл кепилдик",
    scooterFeature1_1: "LED чырактар",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS көзөмөл",
    scooterFeature1_4: "Кош тормоз",
    scooterFeature2_1: "Акылдуу дисплей",
    scooterFeature2_2: "Колдонмо аркылуу башкаруу",
    scooterFeature2_3: "Амортизатор",
    scooterFeature2_4: "Суу өткөрбөс",
    scooterFeature3_1: "Жеңил корпус",
    scooterFeature3_2: "USB заряддоо",
    scooterFeature3_3: "Бүктөлмө",
    scooterFeature3_4: "Кулпулоо",
    scooterFeature4_1: "Спорт режими",
    scooterFeature4_2: "Турбо ылдамдатуу",
    scooterFeature4_3: "Жарыш дисплейи",
    scooterFeature4_4: "Премиум тормоз",
  },
  tg: {
    heroBadge: "⚡ ОЛАМИ СКУТЕРҲОИ БАРҚӢ",
    heroTitle1: "Озодона дар шаҳр парвоз кун",
    heroTitle2: "Скутери барқӣ — нақлиёти оянда",
    heroTitle3: "То 100 км — як пуркунӣ",
    heroTitle4: "Тез, бароҳат ва экологӣ",
    heroDesc: "Навтарин скутерҳои барқӣ — суръат, масофа ва услуб дар як ҷой.",
    heroBtnGame: "🎮 БОЗИ КУН",
    heroBtnCatalog: "🛴 Каталог",
    statsCustomers: "Мизоҷон",
    statsRange: "Масофа",
    statsSpeed: "Суръат",
    statsRating: "Рейтинг",
    catalogBadge: "— КАТАЛОГ —",
    catalogTitle: "СКУТЕРҲОИ",
    catalogTitleRed: "МО",
    catalogSubtitle: "Ба корт зер кунед, то тарафи дигарро бубинед",
    moreInfo: "👆 Барои маълумоти бештар зер кунед",
    features: "ХУСУСИЯТҲО",
    featuresList: "ИМКОНИЯТҲО",
    orderBtn: "🛒 ФАРМОИШ ДИҲЕД",
    speed: "Суръат",
    range: "Масофа",
    charge: "Пуркунӣ",
    weight: "Вазн",
    price: "Нарх",
    turboX1: "TURBO X1",
    turboDesc: "Маъмултарин модел барои шаҳр. Сабук, тез ва масофаи дур.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Барои корбарони касбӣ. Суръат ва қуввати максималӣ.",
    ecoMini: "ECO MINI",
    ecoDesc: "Барои ҷавонон ва донишҷӯён. Интихоби дастраси боваринок.",
    sportGt: "SPORT GT",
    sportDesc: "Барои ронандагони варзишӣ. Модели пурқувваттарин ва тезтарин.",
    gamesBadge: "— БОЗИҲО —",
    gamesTitle: "БОЗӢ КУН &",
    gamesTitleRed: "БОНУС ГИР",
    totalBonus: "Ҳамагӣ бонус",
    gameReaction: "РЕАКСИЯ",
    gameReactionDesc: "Суръатро озмо",
    gameCharge: "ПУРКУНӢ",
    gameChargeDesc: "Скутерро пур кунед",
    gameTapSpeed: "ТАП СУРЪАТ",
    gameTapSpeedDesc: "Кӣ тезтар мезанад?",
    gameQuiz: "ВИКТОРИНА",
    gameQuizDesc: "Дониши худро санҷед",
    reactionDesc: "ВАҚТИ САБЗ ШУДАН ЗАДАН! Барои суръат бонус гиред!",
    reactionStart: "🟢 ОҒОЗ",
    reactionWait: "🔴 ИНТИЗОР...",
    reactionGo: "⚡ ЗАНЕД!!!",
    reactionResult1: "🏆 АЪЛО!",
    reactionResult2: "⚡ ХУБ!",
    reactionResult3: "💪 БОЗ КӮШИШ КУН!",
    reactionBest: "Беҳтарин натиҷа",
    reactionAgain: "БОЗ",
    chargeDesc: "Тугмаро пахш карда нигоҳ дор — ба 100% расад!",
    chargeFull: "🎉 ПУРКУНӢ ПУР ШУД!",
    chargeLost: "💔 Батарея холӣ шуд!",
    chargeAgain: "БОЗ КӮШИШ",
    chargeButton: "🔋 ПАХШ КАРДА НИГОҲ ДОР",
    charging: "⚡ ПУРКУНӢ...",
    tapDesc: "ДАР 5 СОНИЯ ТО МУМКОН ЗИЁД ЗАНЕД!",
    tapStart: "🏁 ОҒОЗ",
    tapResult1: "🔥 АФСОНАВӢ!",
    tapResult2: "⚡ ПРО!",
    tapResult3: "💪 ХУБ!",
    quizBonus1: "🏆 АЪЛО! +200 бонус!",
    quizBonus2: "🎯 Хуб! +100 бонус!",
    quizBonus3: "📚 +25 бонус. Бештар омӯз!",
    quizPerfect: "Натиҷаи АЪЛО!",
    quizGood: "Дониши хуб!",
    quizLearn: "Бештар омӯз!",
    quizAgain: "БОЗ БОЗӢ КУН",
    reviewsBadge: "— АҚИДАҲОИ МИЗОҶОН —",
    reviewsTitle: "АҚИДАҲОИ",
    reviewsTitleRed: "ҲАҚИҚӢ",
    reviewsRating: "500+ ақида",
    featuresBadge: "— ЧАРО МО —",
    featuresTitle: "АФЗАЛИЯТҲОИ",
    featuresTitleRed: "МО",
    featureSpeed: "Суръати Супер",
    featureSpeedDesc: "То 60 км/соат суръат гирифтан, ҳаракати озод дар шаҳр.",
    featureRange: "Масофаи Дур",
    featureRangeDesc: "То 150 км дар як пуркунӣ.",
    featureSafety: "Бехатарӣ",
    featureSafetyDesc: "Системаи тормози ABS, нури LED, унсурҳои инъикоскунанда.",
    featureApp: "Барномаи Оқилона",
    featureAppDesc: "Скутерро тавассути телефон идора кунед.",
    featureEco: "Экологикӣ",
    featureEcoDesc: "0 партов, 0 карбон.",
    featureWarranty: "Хидматрасонии Кафолат",
    featureWarrantyDesc: "2 сол кафолат + нигоҳдории ройгон.",
    ctaTitle: "ИМРӮЗ",
    ctaTitleRed: "ФАРМОИШ ДИҲЕД",
    ctaDesc: "Ба 50 фармоиши аввал — дубулғаи ройгон + 1 сол кафолат!",
    ctaPhone: "📞 ТАМОС",
    ctaTelegram: "💬 Telegram",
    q1: "Афзалияти асосии скутери барқӣ чист?",
    q1Opt1: "Бензин истеъмол намекунад",
    q1Opt2: "Тезтар парвоз мекунад",
    q1Opt3: "Дар зери об кор мекунад",
    q1Opt4: "Садосоз аст",
    q2: "Пуркунӣ чанд вақт давом мекунад?",
    q2Opt1: "10 дақиқа",
    q2Opt2: "1 соат",
    q2Opt3: "2-6 соат",
    q2Opt4: "24 соат",
    q3: "Кадом вақт тормози скутерро санҷидан лозим?",
    q3Opt1: "Дар як сол як маротиба",
    q3Opt2: "Ҳар моҳ",
    q3Opt3: "Пеш аз ҳар савор шудан",
    q3Opt4: "Ҳаргиз",
    q4: "Кадом суръати максималӣ бехатар аст?",
    q4Opt1: "100 км/соат",
    q4Opt2: "60 км/соат",
    q4Opt3: "25-30 км/соат",
    q4Opt4: "5 км/соат",
    q5: "Батареяи скутер чӣ гуна кор мекунад?",
    q5Opt1: "Бо бензин",
    q5Opt2: "Бо офтоб",
    q5Opt3: "Технологияи литий-ион",
    q5Opt4: "Бо ҳаво",
    featureSpeed1: "То 60 км/соат суръат гирифтан",
    featureRange1: "То 150 км",
    featureSafety1: "Системаи тормози ABS",
    featureApp1: "Идоракунӣ тавассути телефон",
    featureEco1: "0 партов",
    featureWarranty1: "2 сол кафолат",
    scooterFeature1_1: "Чароғҳои LED",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "Пайгирии GPS",
    scooterFeature1_4: "Тормози дукарата",
    scooterFeature2_1: "Дисплейи оқилона",
    scooterFeature2_2: "Идоракунӣ тавассути барнома",
    scooterFeature2_3: "Савкунанда",
    scooterFeature2_4: "Обногузар",
    scooterFeature3_1: "Корпуси сабук",
    scooterFeature3_2: "Пуркунии USB",
    scooterFeature3_3: "Тайшаванда",
    scooterFeature3_4: "Қулфи амният",
    scooterFeature4_1: "Реҷими варзишӣ",
    scooterFeature4_2: "Суръатбахшии Турбо",
    scooterFeature4_3: "Дисплейи пойга",
    scooterFeature4_4: "Тормози премиум",
  },
  tr: {
    heroBadge: "⚡ ELEKTRİKLİ SCOOTER DÜNYASI",
    heroTitle1: "Şehirde özgürce uç",
    heroTitle2: "Elektrikli scooter — geleceğin ulaşımı",
    heroTitle3: "100 km'ye kadar — tek şarj",
    heroTitle4: "Hızlı, konforlu ve çevreci",
    heroDesc: "En modern elektrikli scooter'lar — hız, menzil ve stil bir arada.",
    heroBtnGame: "🎮 OYNA",
    heroBtnCatalog: "🛴 Katalog",
    statsCustomers: "Müşteri",
    statsRange: "Menzil",
    statsSpeed: "Hız",
    statsRating: "Puan",
    catalogBadge: "— KATALOG —",
    catalogTitle: "SCOOTER'LARIMIZ",
    catalogTitleRed: "",
    catalogSubtitle: "Kartın arkasını görmek için tıkla",
    moreInfo: "👆 Detaylar için tıkla",
    features: "ÖZELLİKLER",
    featuresList: "ÖZELLİKLER",
    orderBtn: "🛒 SİPARİŞ VER",
    speed: "Hız",
    range: "Menzil",
    charge: "Şarj",
    weight: "Ağırlık",
    price: "Fiyat",
    turboX1: "TURBO X1",
    turboDesc: "Şehir için en popüler model. Hafif, hızlı ve uzun menzilli.",
    ultraPro: "ULTRA PRO",
    ultraDesc: "Profesyonel kullanıcılar için. Maksimum hız ve güç.",
    ecoMini: "ECO MINI",
    ecoDesc: "Gençler ve öğrenciler için ideal. Uygun fiyatlı ve güvenilir seçim.",
    sportGt: "SPORT GT",
    sportDesc: "Spor sürücüler için. En güçlü ve en hızlı model.",
    gamesBadge: "— OYUNLAR —",
    gamesTitle: "OYNA &",
    gamesTitleRed: "BONUS KAZAN",
    totalBonus: "Toplam bonus",
    gameReaction: "REAKSİYON",
    gameReactionDesc: "Hızını test et",
    gameCharge: "ŞARJ",
    gameChargeDesc: "Scooter'ı şarj et",
    gameTapSpeed: "TAP SPEED",
    gameTapSpeedDesc: "En hızlı tıklayan kim?",
    gameQuiz: "BİLGİ YARIŞMASI",
    gameQuizDesc: "Bilgini test et",
    reactionDesc: "YEŞİL olduğunda TIKLA! Hızlı olursan bonus kazanırsın!",
    reactionStart: "🟢 BAŞLAT",
    reactionWait: "🔴 BEKLE...",
    reactionGo: "⚡ TIKLA!!!",
    reactionResult1: "🏆 HARİKA!",
    reactionResult2: "⚡ İYİ!",
    reactionResult3: "💪 TEKRAR DENE!",
    reactionBest: "En iyi derece",
    reactionAgain: "TEKRAR",
    chargeDesc: "Düğmeye basılı tut — 100%'e ulaştır!",
    chargeFull: "🎉 ŞARJ DOLDU!",
    chargeLost: "💔 Pil bitti!",
    chargeAgain: "TEKRAR DENE",
    chargeButton: "🔋 BASILI TUT",
    charging: "⚡ ŞARJ OLUYOR...",
    tapDesc: "5 saniyede mümkün olduğunca çok TIKLA!",
    tapStart: "🏁 BAŞLAT",
    tapResult1: "🔥 EFSANE!",
    tapResult2: "⚡ PRO!",
    tapResult3: "💪 İYİ!",
    quizBonus1: "🏆 MÜKEMMEL! +200 bonus!",
    quizBonus2: "🎯 İyi! +100 bonus!",
    quizBonus3: "📚 +25 bonus. Daha çok öğren!",
    quizPerfect: "MÜKEMMEL sonuç!",
    quizGood: "İyi bilgi!",
    quizLearn: "Daha çok öğren!",
    quizAgain: "TEKRAR OYNA",
    reviewsBadge: "— MÜŞTERİ YORUMLARI —",
    reviewsTitle: "GERÇEK",
    reviewsTitleRed: "YORUMLAR",
    reviewsRating: "500+ yorum",
    featuresBadge: "— NEDEN BİZ —",
    featuresTitle: "AVANTAJLARIMIZ",
    featuresTitleRed: "",
    featureSpeed: "Süper Hız",
    featureSpeedDesc: "60 km/sa hıza kadar hızlanma, şehirde özgür hareket.",
    featureRange: "Uzun Menzil",
    featureRangeDesc: "Tek şarjda 150 km'ye kadar.",
    featureSafety: "Güvenlik",
    featureSafetyDesc: "ABS fren sistemi, LED ışık, yansıtıcı elemanlar.",
    featureApp: "Akıllı Uygulama",
    featureAppDesc: "Scooter'ı telefonla kontrol et.",
    featureEco: "Çevreci",
    featureEcoDesc: "0 emisyon, 0 karbon.",
    featureWarranty: "Garanti Hizmeti",
    featureWarrantyDesc: "2 yıl garanti + ücretsiz bakım.",
    ctaTitle: "BUGÜN",
    ctaTitleRed: "SİPARİŞ VER",
    ctaDesc: "İlk 50 siparişe — ücretsiz kask + 1 yıl garanti!",
    ctaPhone: "📞 İLETİŞİM",
    ctaTelegram: "💬 Telegram",
    q1: "Elektrikli scooter'ın ana avantajı nedir?",
    q1Opt1: "Benzin tüketmez",
    q1Opt2: "Daha hızlı uçar",
    q1Opt3: "Suyun altında çalışır",
    q1Opt4: "Ses çıkarır",
    q2: "Şarj etmek ne kadar sürer?",
    q2Opt1: "10 dakika",
    q2Opt2: "1 saat",
    q2Opt3: "2-6 saat",
    q2Opt4: "24 saat",
    q3: "Scooter frenleri ne zaman kontrol edilmeli?",
    q3Opt1: "Yılda bir kez",
    q3Opt2: "Her ay",
    q3Opt3: "Her sürüşten önce",
    q3Opt4: "Asla",
    q4: "Hangi maksimum hız güvenlidir?",
    q4Opt1: "100 km/sa",
    q4Opt2: "60 km/sa",
    q4Opt3: "25-30 km/sa",
    q4Opt4: "5 km/sa",
    q5: "Scooter pili nasıl çalışır?",
    q5Opt1: "Benzinle",
    q5Opt2: "Güneşle",
    q5Opt3: "Lityum-iyon teknolojisi",
    q5Opt4: "Havayla",
    featureSpeed1: "60 km/sa hıza kadar",
    featureRange1: "150 km'ye kadar",
    featureSafety1: "ABS fren sistemi",
    featureApp1: "Telefonla kontrol",
    featureEco1: "0 emisyon",
    featureWarranty1: "2 yıl garanti",
    scooterFeature1_1: "LED ışıklar",
    scooterFeature1_2: "Bluetooth",
    scooterFeature1_3: "GPS takip",
    scooterFeature1_4: "Çift fren",
    scooterFeature2_1: "Akıllı ekran",
    scooterFeature2_2: "Uygulama kontrolü",
    scooterFeature2_3: "Amortisör",
    scooterFeature2_4: "Su geçirmez",
    scooterFeature3_1: "Hafif gövde",
    scooterFeature3_2: "USB şarj",
    scooterFeature3_3: "Katlanabilir",
    scooterFeature3_4: "Güvenlik kilidi",
    scooterFeature4_1: "Spor modu",
    scooterFeature4_2: "Turbo hızlanma",
    scooterFeature4_3: "Yarış ekranı",
    scooterFeature4_4: "Premium fren",
  },
};

// Scooter ma'lumotlarini yaratuvchi funksiya (tilga qarab)
const getScooters = (t) => [
  { 
    name: t.turboX1, emoji: "🛴", price: "4,990,000", speed: "30 km/h", range: "80 km", 
    charge: "4 soat", weight: "14 kg", color: "#ff4444", badge: "BESTSELLER", 
    desc: t.turboDesc, 
    features: [t.scooterFeature1_1, t.scooterFeature1_2, t.scooterFeature1_3, t.scooterFeature1_4] 
  },
  { 
    name: t.ultraPro, emoji: "⚡", price: "7,490,000", speed: "45 km/h", range: "120 km", 
    charge: "3 soat", weight: "18 kg", color: "#0066cc", badge: "PRO", 
    desc: t.ultraDesc, 
    features: [t.scooterFeature2_1, t.scooterFeature2_2, t.scooterFeature2_3, t.scooterFeature2_4] 
  },
  { 
    name: t.ecoMini, emoji: "🌱", price: "2,490,000", speed: "20 km/h", range: "50 km", 
    charge: "2.5 soat", weight: "10 kg", color: "#22cc66", badge: "ECO", 
    desc: t.ecoDesc, 
    features: [t.scooterFeature3_1, t.scooterFeature3_2, t.scooterFeature3_3, t.scooterFeature3_4] 
  },
  { 
    name: t.sportGt, emoji: "🏎️", price: "9,990,000", speed: "60 km/h", range: "150 km", 
    charge: "2 soat", weight: "22 kg", color: "#ff8800", badge: "SPORT", 
    desc: t.sportDesc, 
    features: [t.scooterFeature4_1, t.scooterFeature4_2, t.scooterFeature4_3, t.scooterFeature4_4] 
  },
];

// Features ma'lumotlarini yaratuvchi funksiya
const getFeatures = (t) => [
  { icon: "⚡", title: t.featureSpeed, desc: t.featureSpeedDesc, color: "#ff4444" },
  { icon: "🔋", title: t.featureRange, desc: t.featureRangeDesc, color: "#22cc44" },
  { icon: "🛡️", title: t.featureSafety, desc: t.featureSafetyDesc, color: "#0088ff" },
  { icon: "📱", title: t.featureApp, desc: t.featureAppDesc, color: "#ffaa00" },
  { icon: "🌱", title: t.featureEco, desc: t.featureEcoDesc, color: "#22cc44" },
  { icon: "🔧", title: t.featureWarranty, desc: t.featureWarrantyDesc, color: "#cc44ff" },
];

// Quiz ma'lumotlarini yaratuvchi funksiya
const getQuizData = (t) => [
  { q: t.q1, opts: [t.q1Opt1, t.q1Opt2, t.q1Opt3, t.q1Opt4], ans: 0, emoji: "⚡" },
  { q: t.q2, opts: [t.q2Opt1, t.q2Opt2, t.q2Opt3, t.q2Opt4], ans: 2, emoji: "🔋" },
  { q: t.q3, opts: [t.q3Opt1, t.q3Opt2, t.q3Opt3, t.q3Opt4], ans: 2, emoji: "🛑" },
  { q: t.q4, opts: [t.q4Opt1, t.q4Opt2, t.q4Opt3, t.q4Opt4], ans: 2, emoji: "🏎️" },
  { q: t.q5, opts: [t.q5Opt1, t.q5Opt2, t.q5Opt3, t.q5Opt4], ans: 2, emoji: "🔬" },
];

// Review ma'lumotlari (tilga qarab o'zgaruvchan emas, nomlar statik)
const getReviewsData = (t) => [
  { name: "Jasur T.", city: "Toshkent", stars: 5, text: "TURBO X1 ni 3 oy oldidan oldim. Har kuni ishlashga borishda ishlataman. Ajoyib!", emoji: "😍", scooter: "TURBO X1" },
  { name: "Malika X.", city: "Samarqand", stars: 5, text: "ECO MINI mening birinchi skooterm edi. Yengil, qulay, narxi ham hamyonbop.", emoji: "🌟", scooter: "ECO MINI" },
  { name: "Bobur S.", city: "Namangan", stars: 5, text: "SPORT GT — bu boshqa daraja! 60km/h ga yetganda shamol bo'lib ketasan.", emoji: "🔥", scooter: "SPORT GT" },
  { name: "Dilnoza A.", city: "Toshkent", stars: 4, text: "ULTRA PRO juda kuchli. Ishlab turibdi, tavsiya qilaman.", emoji: "⚡", scooter: "ULTRA PRO" },
  { name: "Sanjar M.", city: "Buxoro", stars: 5, text: "Yetkazib berish juda tez bo'ldi. Mahsulot sifati a'lo.", emoji: "🏆", scooter: "TURBO X1" },
];

export default function ScooterHome() {
  const [language, setLanguage] = useState('uz')
  const [activeGame, setActiveGame] = useState(0);
  const [bonusMsg, setBonusMsg] = useState(null);
  const [totalBonus, setTotalBonus] = useState(0);
  const [scooters, setScooters] = useState([]);
  const [features, setFeatures] = useState([]);
  const [quizData, setQuizData] = useState([]);
  const [reviewsData, setReviewsData] = useState([]);

  // Tilni localStorage dan olish va o'zgarishlarni kuzatish
  useEffect(() => {
    const savedLang = localStorage.getItem('site-language') || 'uz'
    setLanguage(savedLang)
    updateDataByLanguage(savedLang)

    const handleLanguageChange = () => {
      const newLang = localStorage.getItem('site-language') || 'uz'
      setLanguage(newLang)
      updateDataByLanguage(newLang)
    }

    window.addEventListener('languageChanged', handleLanguageChange)
    return () => window.removeEventListener('languageChanged', handleLanguageChange)
  }, [])

  // Tilga qarab ma'lumotlarni yangilash
  const updateDataByLanguage = (lang) => {
    const t = translations[lang] || translations.uz
    setScooters(getScooters(t))
    setFeatures(getFeatures(t))
    setQuizData(getQuizData(t))
    setReviewsData(getReviewsData(t))
  }

  const t = translations[language] || translations.uz

  // O'yinlar ro'yxati (tilga bog'liq)
  const games = [
    { title: t.gameReaction, icon: "⚡", desc: t.gameReactionDesc, color: "#ff4444" },
    { title: t.gameCharge, icon: "🔋", desc: t.gameChargeDesc, color: "#22cc44" },
    { title: t.gameTapSpeed, icon: "👆", desc: t.gameTapSpeedDesc, color: "#0088ff" },
    { title: t.gameQuiz, icon: "🧠", desc: t.gameQuizDesc, color: "#ffaa00" },
  ];

  const handleBonus = (msg) => {
    setBonusMsg(msg);
    const pts = parseInt(msg.match(/\+(\d+)/)?.[1] || 0);
    setTotalBonus((t) => t + pts);
    setTimeout(() => setBonusMsg(null), 3000);
  };

  // Game 1: Reaction
  function GameReaction({ onBonus }) {
    const [state, setState] = useState("idle");
    const [time, setTime] = useState(0);
    const [best, setBest] = useState(null);
    const startRef = useRef(null);
    const timerRef = useRef(null);

    const start = () => {
      setState("wait");
      const delay = 1500 + Math.random() * 3000;
      timerRef.current = setTimeout(() => {
        startRef.current = Date.now();
        setState("go");
      }, delay);
    };
    const click = () => {
      if (state === "wait") {
        clearTimeout(timerRef.current);
        setState("idle");
        return;
      }
      if (state === "go") {
        const elapsed = Date.now() - startRef.current;
        setTime(elapsed);
        setBest((b) => (b === null || elapsed < b ? elapsed : b));
        setState("result");
        if (elapsed < 250) onBonus("🏆 SUPER! +100 bonus!");
        else if (elapsed < 400) onBonus("⚡ Yaxshi! +50 bonus!");
      }
    };
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "13px", color: COLORS.gray, marginBottom: "12px" }}>{t.reactionDesc}</div>
        <div onClick={state === "idle" || state === "result" ? start : click} style={{ width: "200px", height: "200px", borderRadius: "50%", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: state === "go" ? "linear-gradient(135deg, #22cc44, #008822)" : state === "wait" ? "linear-gradient(135deg, #ff4444, #cc0000)" : "linear-gradient(135deg, #333, #222)", fontSize: "18px", fontWeight: 700, color: "#fff" }}>{state === "idle" ? t.reactionStart : state === "wait" ? t.reactionWait : state === "go" ? t.reactionGo : `${time}ms`}</div>
        {state === "result" && (<div><div style={{ fontSize: "24px", fontWeight: 900, color: time < 250 ? "#22cc44" : time < 400 ? "#ffaa00" : COLORS.red }}>{time < 250 ? t.reactionResult1 : time < 400 ? t.reactionResult2 : t.reactionResult3}</div><div style={{ color: COLORS.gray, fontSize: "14px", margin: "8px 0" }}>Vaqt: {time}ms</div>{best && <div style={{ color: COLORS.red, fontSize: "13px" }}>{t.reactionBest}: {best}ms</div>}<button onClick={start} style={{ marginTop: "12px", padding: "10px 24px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.reactionAgain}</button></div>)}
      </div>
    );
  }

  // Game 2: Charge
  function GameCharge({ onBonus }) {
    const [charging, setCharging] = useState(false);
    const [level, setLevel] = useState(0);
    const [won, setWon] = useState(false);
    const [lost, setLost] = useState(false);
    const intervalRef = useRef(null);
    const startCharge = () => {
      if (won || lost) { setLevel(0); setWon(false); setLost(false); return; }
      setCharging(true);
      intervalRef.current = setInterval(() => {
        setLevel((l) => { if (l >= 100) { clearInterval(intervalRef.current); setWon(true); setCharging(false); onBonus("🔋 FULL ZARYAD! +75 bonus!"); return 100; } return l + 3; });
      }, 80);
    };
    const stopCharge = () => {
      setCharging(false);
      clearInterval(intervalRef.current);
    };
    const pct = Math.min(level, 100);
    const barColor = pct < 30 ? "#ff4444" : pct < 70 ? "#ffaa00" : "#22cc44";
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "13px", color: COLORS.gray, marginBottom: "16px" }}>{t.chargeDesc}</div>
        <div style={{ fontSize: "48px", marginBottom: "8px" }}>{pct >= 100 ? "🔋" : pct > 50 ? "⚡" : "🪫"}</div>
        <div style={{ fontSize: "36px", fontWeight: 900, color: barColor }}>{Math.round(pct)}%</div>
        <div style={{ width: "100%", height: "20px", background: "#222", borderRadius: "10px", marginBottom: "20px" }}><div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${barColor}, ${barColor}88)`, borderRadius: "10px" }} /></div>
        {won ? (<div><div style={{ color: "#22cc44", fontSize: "20px", fontWeight: 700 }}>{t.chargeFull}</div><button onClick={startCharge} style={{ padding: "10px 24px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.reactionAgain}</button></div>) : lost ? (<div><div style={{ color: COLORS.red, fontSize: "18px", fontWeight: 700 }}>{t.chargeLost}</div><button onClick={startCharge} style={{ padding: "10px 24px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.chargeAgain}</button></div>) : (<button onMouseDown={startCharge} onMouseUp={stopCharge} onTouchStart={startCharge} onTouchEnd={stopCharge} style={{ padding: "14px 40px", background: charging ? "linear-gradient(135deg, #22cc44, #008822)" : "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", fontWeight: 700, cursor: "pointer" }}>{charging ? t.charging : t.chargeButton}</button>)}
      </div>
    );
  }

  // Game 3: Tap Speed
  function GameTapSpeed({ onBonus }) {
    const [started, setStarted] = useState(false);
    const [taps, setTaps] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    const [done, setDone] = useState(false);
    const timerRef = useRef(null);
    const startGame = () => {
      setStarted(true); setTaps(0); setTimeLeft(5); setDone(false);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => { if (t <= 1) { clearInterval(timerRef.current); setDone(true); setStarted(false); return 0; } return t - 1; });
      }, 1000);
    };
    useEffect(() => { if (done && taps > 0) { if (taps >= 25) onBonus("🔥 ULTRA TEZKOR! +150 bonus!"); else if (taps >= 15) onBonus("⚡ Juda tez! +80 bonus!"); else onBonus("👍 +30 bonus olding!"); } }, [done]);
    const tap = () => { if (started) setTaps((t) => t + 1); };
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "13px", color: COLORS.gray, marginBottom: "12px" }}>{t.tapDesc}</div>
        {!started && !done && (<button onClick={startGame} style={{ padding: "12px 32px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer", marginBottom: "16px" }}>{t.tapStart}</button>)}
        {started && (<div><div style={{ fontSize: "40px", fontWeight: 900, color: timeLeft <= 2 ? COLORS.red : "#ffaa00" }}>{timeLeft}s</div></div>)}
        <div onClick={tap} style={{ width: "180px", height: "180px", borderRadius: "50%", background: started ? "linear-gradient(135deg, #ff4444, #cc0000)" : "#1a1a1a", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", cursor: started ? "pointer" : "default", fontSize: started ? "40px" : "28px" }}>{started ? taps : done ? taps : "🛴"}</div>
        {started && <div style={{ fontSize: "32px", fontWeight: 900 }}>{taps} 👆</div>}
        {done && (<div><div style={{ fontSize: "28px", fontWeight: 900, color: taps >= 25 ? "#ffaa00" : taps >= 15 ? "#22cc44" : COLORS.red }}>{taps >= 25 ? t.tapResult1 : taps >= 15 ? t.tapResult2 : t.tapResult3}</div><div style={{ color: COLORS.gray, marginBottom: "12px" }}>{taps} marta bosdingiz</div><button onClick={startGame} style={{ padding: "10px 24px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.reactionAgain}</button></div>)}
      </div>
    );
  }

  // Game 4: Quiz
  function GameQuiz({ onBonus }) {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(null);
    const [done, setDone] = useState(false);
    const currentQuizData = quizData;
    
    const answer = (idx) => {
      if (answered !== null) return;
      setAnswered(idx);
      const correct = idx === currentQuizData[current]?.ans;
      if (correct) setScore((s) => s + 1);
      setTimeout(() => {
        if (current + 1 >= currentQuizData.length) {
          setDone(true);
          const finalScore = score + (correct ? 1 : 0);
          if (finalScore >= 5) onBonus(t.quizBonus1);
          else if (finalScore >= 3) onBonus(t.quizBonus2);
          else onBonus(t.quizBonus3);
        } else { setCurrent((c) => c + 1); setAnswered(null); }
      }, 1200);
    };
    const reset = () => { setCurrent(0); setScore(0); setAnswered(null); setDone(false); };
    if (currentQuizData.length === 0) return null;
    const q = currentQuizData[current];
    if (done) {
      return (<div style={{ textAlign: "center" }}><div style={{ fontSize: "60px", marginBottom: "16px" }}>{score >= 5 ? "🏆" : score >= 3 ? "🥇" : "📚"}</div><div style={{ fontSize: "32px", fontWeight: 900 }}>{score}/{currentQuizData.length}</div><div style={{ color: COLORS.gray, margin: "8px 0 20px" }}>{score >= 5 ? t.quizPerfect : score >= 3 ? t.quizGood : t.quizLearn}</div><button onClick={reset} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.quizAgain}</button></div>);
    }
    if (!q) return null;
    return (<div><div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}><span>{current + 1}/{currentQuizData.length}</span><span style={{ color: COLORS.red, fontWeight: 700 }}>★ {score}</span></div><div style={{ width: "100%", height: "4px", background: "#222", borderRadius: "2px", marginBottom: "20px" }}><div style={{ height: "100%", width: `${((current) / currentQuizData.length) * 100}%`, background: "linear-gradient(90deg, #ff4444, #cc0000)" }} /></div><div style={{ fontSize: "24px", textAlign: "center", marginBottom: "8px" }}>{q.emoji}</div><div style={{ fontSize: "15px", fontWeight: 700, textAlign: "center", marginBottom: "20px" }}>{q.q}</div><div style={{ display: "grid", gap: "10px" }}>{q.opts.map((opt, idx) => { const isCorrect = answered !== null && idx === q.ans; const isWrong = answered === idx && idx !== q.ans; return (<button key={idx} onClick={() => answer(idx)} style={{ padding: "12px 16px", background: isCorrect ? "rgba(34,204,68,0.2)" : isWrong ? "rgba(255,68,68,0.2)" : "rgba(255,255,255,0.04)", border: `1px solid ${isCorrect ? "#22cc44" : isWrong ? "#ff4444" : "rgba(255,255,255,0.1)"}`, borderRadius: "12px", color: isCorrect ? "#22cc44" : isWrong ? "#ff4444" : COLORS.white, fontSize: "14px", cursor: "pointer", textAlign: "left" }}>{String.fromCharCode(65 + idx)}. {opt} {isCorrect ? "✓" : isWrong ? "✗" : ""}</button>); })}</div></div>);
  }

  // Hero Section
  const HeroSection = () => {
    const [count, setCount] = useState(0);
    useEffect(() => { const timer = setInterval(() => setCount((c) => (c + 1) % 4), 3000); return () => clearInterval(timer); }, []);
    const headlines = [t.heroTitle1, t.heroTitle2, t.heroTitle3, t.heroTitle4];
    return (
      <section style={{ position: "relative", padding: "100px 40px 80px", textAlign: "center", overflow: "hidden" }}>
        {[...Array(6)].map((_, i) => (<div key={i} style={{ position: "absolute", borderRadius: "50%", background: `radial-gradient(circle, rgba(255,68,68,${0.06 + i * 0.01}), transparent)`, width: `${150 + i * 80}px`, height: `${150 + i * 80}px`, top: `${10 + i * 8}%`, left: `${5 + i * 15}%`, animation: `pulse ${3 + i}s ease-in-out infinite alternate`, pointerEvents: "none" }} />))}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-block", background: "linear-gradient(135deg, rgba(255,68,68,0.15), rgba(255,68,68,0.05))", border: "1px solid rgba(255,68,68,0.3)", borderRadius: "50px", padding: "6px 20px", fontSize: "12px", color: COLORS.red, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "24px" }}>{t.heroBadge}</div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, color: COLORS.white, lineHeight: 1.1, marginBottom: "16px", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "2px" }}><span style={{ color: COLORS.red }}>{headlines[count].split(" ")[0]}</span> {headlines[count].split(" ").slice(1).join(" ")}</h1>
          <p style={{ fontSize: "18px", color: COLORS.gray, maxWidth: "500px", margin: "0 auto 40px", lineHeight: 1.7 }}>{t.heroDesc}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("games-section")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "linear-gradient(135deg, #ff4444, #cc0000)", color: "#fff", border: "none", padding: "14px 36px", borderRadius: "50px", fontSize: "16px", fontWeight: 700, cursor: "pointer", boxShadow: "0 0 30px rgba(255,68,68,0.4)" }}>{t.heroBtnGame}</button>
            <button onClick={() => document.getElementById("scooters-section")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "transparent", color: COLORS.white, border: "1px solid rgba(255,255,255,0.2)", padding: "14px 36px", borderRadius: "50px", fontSize: "16px", cursor: "pointer" }}>{t.heroBtnCatalog}</button>
          </div>
          <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginTop: "60px", flexWrap: "wrap" }}>
            {[["500+", t.statsCustomers], ["100km", t.statsRange], ["25km/h", t.statsSpeed], ["4.9★", t.statsRating]].map(([val, label]) => (<div key={label} style={{ textAlign: "center" }}><div style={{ fontSize: "28px", fontWeight: 900, color: COLORS.red, fontFamily: "'Bebas Neue', sans-serif" }}>{val}</div><div style={{ fontSize: "12px", color: COLORS.gray, letterSpacing: "2px", textTransform: "uppercase" }}>{label}</div></div>))}
          </div>
        </div>
      </section>
    );
  };

  // Scooter Cards
  const ScooterCards = () => {
    const [hovered, setHovered] = useState(null);
    const [flipped, setFlipped] = useState(null);
    const currentScooters = scooters;
    
    return (
      <section id="scooters-section" style={{ padding: "80px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ fontSize: "13px", color: COLORS.red, letterSpacing: "4px", marginBottom: "12px" }}>{t.catalogBadge}</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: COLORS.white }}>{t.catalogTitle} <span style={{ color: COLORS.red }}>{t.catalogTitleRed}</span></h2>
          <p style={{ color: COLORS.gray, fontSize: "16px", marginTop: "12px" }}>{t.catalogSubtitle}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px", maxWidth: "1200px", margin: "0 auto" }}>
          {currentScooters.map((sc, i) => (
            <div key={sc.name} onClick={() => setFlipped(flipped === i ? null : i)} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer", perspective: "1000px", height: "360px" }}>
              <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transition: "transform 0.7s", transform: flipped === i ? "rotateY(180deg)" : hovered === i ? "rotateY(15deg) scale(1.02)" : "rotateY(0)" }}>
                <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", background: "linear-gradient(145deg, #111111, #0d0d0d)", border: `1px solid ${hovered === i || flipped === i ? sc.color : "rgba(255,255,255,0.06)"}`, borderRadius: "20px", padding: "28px" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: `linear-gradient(90deg, transparent, ${sc.color}, transparent)` }} />
                  <div style={{ display: "inline-block", background: sc.color + "22", border: `1px solid ${sc.color}55`, borderRadius: "50px", padding: "4px 14px", fontSize: "11px", color: sc.color, fontWeight: 700, letterSpacing: "2px", marginBottom: "20px" }}>{sc.badge}</div>
                  <div style={{ fontSize: "72px", textAlign: "center", marginBottom: "8px" }}>{sc.emoji}</div>
                  <h3 style={{ fontSize: "24px", fontWeight: 900, textAlign: "center" }}>{sc.name}</h3>
                  <p style={{ color: COLORS.gray, fontSize: "13px", textAlign: "center", marginBottom: "20px" }}>{sc.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    {[["⚡", sc.speed, t.speed], ["🔋", sc.range, t.range]].map(([icon, val, lbl]) => (<div key={lbl} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "10px", textAlign: "center" }}><div>{icon}</div><div style={{ fontWeight: 700, color: sc.color }}>{val}</div><div style={{ fontSize: "10px", color: COLORS.gray }}>{lbl}</div></div>))}
                  </div>
                  <div style={{ marginTop: "16px", textAlign: "center", fontSize: "22px", fontWeight: 900 }}>{sc.price} <span style={{ fontSize: "13px", color: COLORS.gray }}>so'm</span></div>
                  <div style={{ textAlign: "center", marginTop: "8px", fontSize: "12px", color: COLORS.gray }}>{t.moreInfo}</div>
                </div>
                <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: `linear-gradient(145deg, ${sc.color}22, #0d0d0d)`, border: `1px solid ${sc.color}55`, borderRadius: "20px", padding: "28px" }}>
                  <h3 style={{ fontSize: "22px", fontWeight: 900, color: sc.color }}>{sc.name} — {t.features}</h3>
                  <div style={{ display: "grid", gap: "10px", marginTop: "16px" }}>
                    {[["⚡ " + t.speed, sc.speed], ["🔋 " + t.range, sc.range], ["⏱️ " + t.charge, sc.charge], ["⚖️ " + t.weight, sc.weight], ["💰 " + t.price, sc.price + " so'm"]].map(([k, v]) => (<div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.04)", borderRadius: "10px" }}><span style={{ color: COLORS.gray }}>{k}</span><span style={{ color: COLORS.white, fontWeight: 700 }}>{v}</span></div>))}
                  </div>
                  <div style={{ marginTop: "16px" }}><div style={{ fontSize: "12px", color: COLORS.gray, marginBottom: "8px", letterSpacing: "2px" }}>{t.featuresList}</div><div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>{sc.features.map((f) => (<span key={f} style={{ background: sc.color + "22", border: `1px solid ${sc.color}44`, borderRadius: "50px", padding: "4px 10px", fontSize: "11px", color: sc.color }}>✓ {f}</span>))}</div></div>
                  <button style={{ width: "100%", marginTop: "20px", padding: "12px", background: `linear-gradient(135deg, ${sc.color}, ${sc.color}aa)`, border: "none", borderRadius: "12px", color: "#fff", fontWeight: 700, cursor: "pointer" }}>{t.orderBtn}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  // Info Section
  const InfoSection = () => {
    const currentFeatures = features;
    return (
      <section style={{ padding: "80px 40px", background: "rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ fontSize: "13px", color: COLORS.red, letterSpacing: "4px", marginBottom: "12px" }}>{t.featuresBadge}</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900 }}>{t.featuresTitle} <span style={{ color: COLORS.red }}>{t.featuresTitleRed}</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", maxWidth: "1100px", margin: "0 auto" }}>
          {currentFeatures.map((f, i) => (<div key={i} style={{ background: "linear-gradient(145deg, #111, #0d0d0d)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "20px", padding: "28px" }}><div style={{ width: "56px", height: "56px", borderRadius: "16px", background: f.color + "15", border: `1px solid ${f.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", marginBottom: "16px" }}>{f.icon}</div><h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>{f.title}</h3><p style={{ fontSize: "14px", color: COLORS.gray, lineHeight: 1.7 }}>{f.desc}</p></div>))}
        </div>
      </section>
    );
  };

  // Games Section
  const GamesSection = () => {
    const currentGames = games;
    return (
      <section id="games-section" style={{ padding: "80px 40px", background: "rgba(255,68,68,0.02)" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{ fontSize: "13px", color: COLORS.red, letterSpacing: "4px", marginBottom: "12px" }}>{t.gamesBadge}</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900 }}>{t.gamesTitle} <span style={{ color: COLORS.red }}>{t.gamesTitleRed}</span></h2>
          {totalBonus > 0 && (<div style={{ display: "inline-block", marginTop: "16px", background: "linear-gradient(135deg, rgba(255,68,68,0.2), rgba(255,68,68,0.05))", border: "1px solid rgba(255,68,68,0.4)", borderRadius: "50px", padding: "8px 24px", color: COLORS.red, fontWeight: 700, fontSize: "16px" }}>🏆 {t.totalBonus}: {totalBonus} ball</div>)}
        </div>
        {bonusMsg && (<div style={{ position: "fixed", top: "30px", right: "30px", zIndex: 9999, background: "linear-gradient(135deg, #ff4444, #cc0000)", color: "#fff", padding: "16px 28px", borderRadius: "16px", fontWeight: 700, fontSize: "18px" }}>{bonusMsg}</div>)}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", maxWidth: "800px", margin: "0 auto 40px" }}>
          {currentGames.map((g, i) => (<button key={i} onClick={() => setActiveGame(i)} style={{ padding: "16px 12px", background: activeGame === i ? `linear-gradient(135deg, ${g.color}33, ${g.color}11)` : "rgba(255,255,255,0.03)", border: `1px solid ${activeGame === i ? g.color : "rgba(255,255,255,0.08)"}`, borderRadius: "16px", color: activeGame === i ? g.color : COLORS.gray, cursor: "pointer" }}><div style={{ fontSize: "24px", marginBottom: "6px" }}>{g.icon}</div><div style={{ fontSize: "12px", fontWeight: 700 }}>{g.title}</div><div style={{ fontSize: "10px", color: COLORS.gray }}>{g.desc}</div></button>))}
        </div>
        <div style={{ maxWidth: "500px", margin: "0 auto", background: "rgba(255,255,255,0.02)", border: `1px solid ${currentGames[activeGame]?.color || "#ff4444"}33`, borderRadius: "24px", padding: "36px" }}>
          <div style={{ marginBottom: "24px", textAlign: "center" }}><span style={{ fontSize: "32px" }}>{currentGames[activeGame]?.icon}</span><h3 style={{ color: currentGames[activeGame]?.color, fontSize: "18px", fontWeight: 700 }}>{currentGames[activeGame]?.title} O'YINI</h3></div>
          {activeGame === 0 && <GameReaction onBonus={handleBonus} />}
          {activeGame === 1 && <GameCharge onBonus={handleBonus} />}
          {activeGame === 2 && <GameTapSpeed onBonus={handleBonus} />}
          {activeGame === 3 && <GameQuiz onBonus={handleBonus} />}
        </div>
      </section>
    );
  };

  // Reviews Section
  const ReviewsSection = () => {
    const currentReviews = reviewsData;
    return (
      <section style={{ padding: "80px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ fontSize: "13px", color: COLORS.red, letterSpacing: "4px", marginBottom: "12px" }}>{t.reviewsBadge}</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900 }}>{t.reviewsTitle} <span style={{ color: COLORS.red }}>{t.reviewsTitleRed}</span></h2>
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "16px" }}>{"★★★★★".split("").map((s, i) => (<span key={i} style={{ fontSize: "24px", color: "#ffaa00" }}>{s}</span>))}<span style={{ color: COLORS.gray, marginLeft: "8px" }}>4.9/5 ({t.reviewsRating})</span></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", maxWidth: "1100px", margin: "0 auto" }}>
          {currentReviews.map((r, i) => (<div key={i} style={{ background: "linear-gradient(145deg, #111, #0d0d0d)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "24px", position: "relative" }}><div style={{ position: "absolute", top: "20px", right: "20px", fontSize: "28px", opacity: 0.6 }}>{r.emoji}</div><div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}><div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "linear-gradient(135deg, #ff4444, #cc0000)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "16px", color: "#fff" }}>{r.name[0]}</div><div><div style={{ fontWeight: 700 }}>{r.name}</div><div style={{ fontSize: "12px", color: COLORS.gray }}>{r.city}</div></div></div><div style={{ display: "flex", gap: "2px", marginBottom: "12px" }}>{[...Array(r.stars)].map((_, j) => <span key={j} style={{ color: "#ffaa00", fontSize: "14px" }}>★</span>)}</div><p style={{ color: "#bbb", fontSize: "14px", lineHeight: 1.7, marginBottom: "16px" }}>"{r.text}"</p><div style={{ display: "inline-block", background: "rgba(255,68,68,0.1)", border: "1px solid rgba(255,68,68,0.2)", borderRadius: "50px", padding: "4px 12px", fontSize: "11px", color: COLORS.red }}>🛴 {r.scooter}</div></div>))}
        </div>
      </section>
    );
  };

  // CTA Section
  const CTASection = () => {
    return (
      <section style={{ padding: "100px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(255,68,68,0.12), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "64px", marginBottom: "24px" }}>🛴</div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 900, marginBottom: "16px" }}>{t.ctaTitle} <span style={{ color: COLORS.red }}>{t.ctaTitleRed}</span></h2>
          <p style={{ color: COLORS.gray, fontSize: "18px", maxWidth: "400px", margin: "0 auto 40px" }}>{t.ctaDesc}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => window.location.href = '/kontaktlar'} style={{ padding: "16px 48px", fontSize: "18px", fontWeight: 700, background: "linear-gradient(135deg, #ff4444, #cc0000)", border: "none", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.ctaPhone}</button>
            <button style={{ padding: "16px 48px", fontSize: "18px", fontWeight: 700, background: "transparent", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "50px", color: "#fff", cursor: "pointer" }}>{t.ctaTelegram}</button>
          </div>
        </div>
      </section>
    );
  };

  // MAIN RETURN
  return (
    <div style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #0f0f0f 30%, #141414 60%, #0a0a0a 100%)", minHeight: "100vh", color: COLORS.white, fontFamily: "'Inter', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.1);opacity:1} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
      <HeroSection />
      <ScooterCards />
      <InfoSection />
      <GamesSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}