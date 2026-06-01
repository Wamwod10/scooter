// Oplata.jsx - 8 til bilan to'liq qo'llab-quvvatlanadi
import React, { useState, useEffect } from 'react'
import './Sd2.css'

const Oplata = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')
  const [selectedPayment, setSelectedPayment] = useState('payme')
  const [showModal, setShowModal] = useState(false)
  const [language, setLanguage] = useState('uz')

  // 8 ta til - Home3 bilan bir xil
  const translations = {
    uz: {
      // Hero section
      heroBadge: "✦ XAVFSIZ TO'LOV ✦",
      heroTitle: "To'lov",
      heroTitleHighlight: "va Abonement",
      heroDescription: "O'zingizga mos abonement rejasini tanlang va Skilmax imkoniyatlaridan foydalaning",
      customers: "Mijozlar",
      satisfaction: "Mamnuniyat",
      support: "Support",
      
      // Plans section
      plansTitle: "Abonement",
      plansTitleHighlight: "Rejalari",
      plansSubtitle: "Sizga eng mos rejani tanlang va imkoniyatlardan foydalaning",
      perMonth: "oyiga",
      selected: "Tanlangan",
      select: "Tanlash",
      popular: "✦ ENG OMMABOP ✦",
      
      // Plan features
      basicName: "Basic",
      standardName: "Standard",
      premiumName: "Premium",
      basicFeatures: ["1 oy muddat", "Cheklangan skuterlar (3 ta model)", "Standart sug'urta", "Telefon orqali support (9:00-18:00)", "60 km/kun masofa", "Yo'l-yo'riq mobil ilova"],
      standardFeatures: ["3 oy muddat", "Barcha skuterlar (10+ model)", "Kengaytirilgan sug'urta", "24/7 tezkor support", "Bepul yetkazib berish", "Mavsumiy chegirmalar", "120 km/kun masofa", "Yo'l-yo'riq mobil ilova", "Shahar bo'ylab bepul harakat"],
      premiumFeatures: ["12 oy muddat", "Premium mototsikllar (20+ model)", "VIP sug'urta (to'liq qoplash)", "Shaxsiy menejer", "Bepul yetkazib berish", "Maxsus aksiyalar", "Ikki kishi uchun bepul", "Cheksiz masofa", "Maxsus trening kursi", "Yillik texnik xizmat ko'rsatish"],
      
      // Payment methods
      paymentTitle: "To'lov",
      paymentTitleHighlight: "Usullari",
      paymentSubtitle: "Qulay to'lov tizimlaridan birini tanlang",
      paymeDesc: "Visa, Mastercard orqali tez to'lov",
      clickDesc: "Click ilovasi orqali bir marta bosish",
      apelsinDesc: "Apelsin hisobingizdan to'lov",
      humoDesc: "Humo kartalari orqali to'lov",
      uzcardDesc: "Uzcard kartalari orqali to'lov",
      cashDesc: "Ofisda naqd pul to'lovi",
      
      // Benefits
      benefitsTitle: "Nega",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Bizning afzalliklarimiz",
      fastDelivery: "Tezkor yetkazib berish",
      fastDeliveryDesc: "24 soat ichida bepul yetkazib berish",
      securePayment: "Xavfsiz to'lov",
      securePaymentDesc: "SSL sertifikati bilan himoyalangan",
      support247: "24/7 Support",
      support247Desc: "Istalgan vaqtda yordam",
      moneyBack: "14 kunlik kafolat",
      moneyBackDesc: "Pulni qaytarish imkoniyati",
      
      // FAQ
      faqTitle: "Ko'p so'raladigan",
      faqTitleHighlight: "savollar",
      faqSubtitle: "Sizni qiziqtirgan savollarga javoblar",
      faq1Question: "To'lovni qanday amalga oshirish mumkin?",
      faq1Answer: "Payme, Click, Apelsin, Humo, Uzcard yoki naqd pul orqali to'lov qilishingiz mumkin. Barcha to'lovlar xavfsiz himoyalangan.",
      faq2Question: "Pulni qaytarish mumkinmi?",
      faq2Answer: "Ha, 14 kun ichida siz pulni to'liq qaytarib olishingiz mumkin. Buning uchun bizning support xizmatimizga murojaat qiling va ariza yozing.",
      faq3Question: "Abonementni qanday bekor qilish mumkin?",
      faq3Answer: "Abonementni istalgan vaqtda shaxsiy kabinet orqali bekor qilishingiz mumkin. Bekor qilinganda qolgan kunlar uchun pul qaytariladi.",
      faq4Question: "Qanday skuterlardan foydalanish mumkin?",
      faq4Answer: "Standard rejada barcha skuterlar, Premium rejada esa mototsikllar ham mavjud. To'liq ro'yxatni mahsulotlar bo'limida ko'rishingiz mumkin.",
      faq5Question: "Yuridik shaxslar uchun ham abonement bormi?",
      faq5Answer: "Ha, yuridik shaxslar uchun alohida shartlar va narxlar mavjud. Batafsil ma'lumot olish uchun bizning menejerlarimizga murojaat qiling.",
      faq6Question: "Chegirmalar mavjudmi?",
      faq6Answer: "Ha, 3 oylik va 12 oylik abonementlarda chegirmalar mavjud. Shuningdek, talabalar va nafaqaxo'rlar uchun maxsus chegirmalar amal qiladi.",
      
      // CTA
      ctaTitle: "Hozir obuna bo'ling!",
      ctaDescription: "Birinchi oy uchun 50% chegirma faqat shu haftada",
      ctaButton: "Obuna bo'lish",
      modalText: "To'lov amalga oshirilmoqda..."
    },
    ru: {
      heroBadge: "✦ БЕЗОПАСНАЯ ОПЛАТА ✦",
      heroTitle: "Оплата",
      heroTitleHighlight: "и Абонемент",
      heroDescription: "Выберите подходящий план абонемента и пользуйтесь возможностями Skilmax",
      customers: "Клиентов",
      satisfaction: "Довольны",
      support: "Поддержка",
      plansTitle: "Абонемент",
      plansTitleHighlight: "Планы",
      plansSubtitle: "Выберите лучший план для себя и пользуйтесь преимуществами",
      perMonth: "в месяц",
      selected: "Выбрано",
      select: "Выбрать",
      popular: "✦ ПОПУЛЯРНЫЙ ✦",
      basicName: "Базовый",
      standardName: "Стандарт",
      premiumName: "Премиум",
      basicFeatures: ["1 месяц", "Ограниченные скутеры (3 модели)", "Стандартная страховка", "Поддержка по телефону (9:00-18:00)", "60 км/день", "Мобильное приложение"],
      standardFeatures: ["3 месяца", "Все скутеры (10+ моделей)", "Расширенная страховка", "Круглосуточная поддержка", "Бесплатная доставка", "Сезонные скидки", "120 км/день", "Мобильное приложение", "Бесплатное передвижение по городу"],
      premiumFeatures: ["12 месяцев", "Премиум мотоциклы (20+ моделей)", "VIP страховка", "Личный менеджер", "Бесплатная доставка", "Специальные акции", "Бесплатно для двоих", "Безлимитный пробег", "Тренировочный курс", "Годовое техобслуживание"],
      paymentTitle: "Способы",
      paymentTitleHighlight: "Оплаты",
      paymentSubtitle: "Выберите удобный способ оплаты",
      paymeDesc: "Быстрая оплата через Visa, Mastercard",
      clickDesc: "Оплата в один клик через Click",
      apelsinDesc: "Оплата со счета Apelsin",
      humoDesc: "Оплата картами Humo",
      uzcardDesc: "Оплата картами Uzcard",
      cashDesc: "Наличный расчет в офисе",
      benefitsTitle: "Почему",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Наши преимущества",
      fastDelivery: "Быстрая доставка",
      fastDeliveryDesc: "Бесплатная доставка за 24 часа",
      securePayment: "Безопасная оплата",
      securePaymentDesc: "Защищено SSL сертификатом",
      support247: "Круглосуточная поддержка",
      support247Desc: "Помощь в любое время",
      moneyBack: "14 дней гарантии",
      moneyBackDesc: "Возврат денег",
      faqTitle: "Часто задаваемые",
      faqTitleHighlight: "вопросы",
      faqSubtitle: "Ответы на интересующие вас вопросы",
      faq1Question: "Как произвести оплату?",
      faq1Answer: "Вы можете оплатить через Payme, Click, Apelsin, Humo, Uzcard или наличными в офисе. Все платежи защищены.",
      faq2Question: "Можно ли вернуть деньги?",
      faq2Answer: "Да, в течение 14 дней вы можете полностью вернуть деньги. Для этого обратитесь в нашу службу поддержки.",
      faq3Question: "Как отменить абонемент?",
      faq3Answer: "Вы можете отменить абонемент в любое время в личном кабинете. При отмене деньги за оставшиеся дни возвращаются.",
      faq4Question: "Какими скутерами можно пользоваться?",
      faq4Answer: "В стандартном плане доступны все скутеры, в премиум плане - также мотоциклы.",
      faq5Question: "Есть ли абонемент для юрлиц?",
      faq5Answer: "Да, для юридических лиц действуют специальные условия и цены.",
      faq6Question: "Есть ли скидки?",
      faq6Answer: "Да, действуют скидки на 3-х и 12-ти месячные абонементы, а также для студентов и пенсионеров.",
      ctaTitle: "Подпишитесь сейчас!",
      ctaDescription: "50% скидка на первый месяц только на этой неделе",
      ctaButton: "Подписаться",
      modalText: "Обработка платежа..."
    },
    en: {
      heroBadge: "✦ SECURE PAYMENT ✦",
      heroTitle: "Payment",
      heroTitleHighlight: "& Subscription",
      heroDescription: "Choose the right subscription plan and enjoy Skilmax benefits",
      customers: "Customers",
      satisfaction: "Satisfaction",
      support: "Support",
      plansTitle: "Subscription",
      plansTitleHighlight: "Plans",
      plansSubtitle: "Choose the best plan for you and enjoy the benefits",
      perMonth: "per month",
      selected: "Selected",
      select: "Select",
      popular: "✦ MOST POPULAR ✦",
      basicName: "Basic",
      standardName: "Standard",
      premiumName: "Premium",
      basicFeatures: ["1 month duration", "Limited scooters (3 models)", "Standard insurance", "Phone support (9:00-18:00)", "60 km/day", "Mobile app"],
      standardFeatures: ["3 months duration", "All scooters (10+ models)", "Extended insurance", "24/7 fast support", "Free delivery", "Seasonal discounts", "120 km/day", "Mobile app", "Free city movement"],
      premiumFeatures: ["12 months duration", "Premium motorcycles (20+ models)", "VIP insurance (full coverage)", "Personal manager", "Free delivery", "Special promotions", "Free for two", "Unlimited mileage", "Special training course", "Annual maintenance"],
      paymentTitle: "Payment",
      paymentTitleHighlight: "Methods",
      paymentSubtitle: "Choose a convenient payment method",
      paymeDesc: "Fast payment via Visa, Mastercard",
      clickDesc: "One-click payment via Click",
      apelsinDesc: "Payment from Apelsin account",
      humoDesc: "Payment via Humo cards",
      uzcardDesc: "Payment via Uzcard cards",
      cashDesc: "Cash payment at the office",
      benefitsTitle: "Why",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Our advantages",
      fastDelivery: "Fast delivery",
      fastDeliveryDesc: "Free delivery within 24 hours",
      securePayment: "Secure payment",
      securePaymentDesc: "Protected by SSL certificate",
      support247: "24/7 Support",
      support247Desc: "Help anytime",
      moneyBack: "14-day guarantee",
      moneyBackDesc: "Money back guarantee",
      faqTitle: "Frequently Asked",
      faqTitleHighlight: "Questions",
      faqSubtitle: "Answers to your questions",
      faq1Question: "How to make a payment?",
      faq1Answer: "You can pay via Payme, Click, Apelsin, Humo, Uzcard or cash at the office. All payments are securely protected.",
      faq2Question: "Can I get a refund?",
      faq2Answer: "Yes, within 14 days you can get a full refund. Contact our support service to do so.",
      faq3Question: "How to cancel a subscription?",
      faq3Answer: "You can cancel your subscription anytime in your personal account. The remaining days will be refunded.",
      faq4Question: "What scooters can I use?",
      faq4Answer: "The Standard plan includes all scooters, while the Premium plan also includes motorcycles.",
      faq5Question: "Is there a subscription for legal entities?",
      faq5Answer: "Yes, special terms and prices are available for legal entities.",
      faq6Question: "Are there any discounts?",
      faq6Answer: "Yes, discounts are available for 3-month and 12-month subscriptions, as well as for students and pensioners.",
      ctaTitle: "Subscribe now!",
      ctaDescription: "50% discount for the first month only this week",
      ctaButton: "Subscribe",
      modalText: "Processing payment..."
    },
    zh: {
      heroBadge: "✦ 安全支付 ✦",
      heroTitle: "支付",
      heroTitleHighlight: "与订阅",
      heroDescription: "选择合适的订阅计划，享受Skilmax的福利",
      customers: "客户",
      satisfaction: "满意度",
      support: "支持",
      plansTitle: "订阅",
      plansTitleHighlight: "计划",
      plansSubtitle: "选择最适合您的计划并享受福利",
      perMonth: "每月",
      selected: "已选",
      select: "选择",
      popular: "✦ 最受欢迎 ✦",
      basicName: "基础",
      standardName: "标准",
      premiumName: "高级",
      basicFeatures: ["1个月", "限量踏板车(3种)", "标准保险", "电话支持(9:00-18:00)", "60公里/天", "手机应用"],
      standardFeatures: ["3个月", "所有踏板车(10+种)", "扩展保险", "24/7快速支持", "免费配送", "季节性折扣", "120公里/天", "手机应用", "免费城市出行"],
      premiumFeatures: ["12个月", "高级摩托车(20+种)", "VIP保险", "私人经理", "免费配送", "特别优惠", "两人免费", "无限里程", "培训课程", "年度保养"],
      paymentTitle: "支付",
      paymentTitleHighlight: "方式",
      paymentSubtitle: "选择方便的支付方式",
      paymeDesc: "通过Visa、Mastercard快速支付",
      clickDesc: "通过Click一键支付",
      apelsinDesc: "通过Apelsin账户支付",
      humoDesc: "通过Humo卡支付",
      uzcardDesc: "通过Uzcard卡支付",
      cashDesc: "办公室现金支付",
      benefitsTitle: "为什么选择",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "我们的优势",
      fastDelivery: "快速配送",
      fastDeliveryDesc: "24小时内免费配送",
      securePayment: "安全支付",
      securePaymentDesc: "SSL证书保护",
      support247: "24/7支持",
      support247Desc: "随时帮助",
      moneyBack: "14天保证",
      moneyBackDesc: "退款保证",
      faqTitle: "常见",
      faqTitleHighlight: "问题",
      faqSubtitle: "您问题的答案",
      faq1Question: "如何付款？",
      faq1Answer: "您可以通过Payme、Click、Apelsin、Humo、Uzcard或办公室现金支付。所有支付都有安全保护。",
      faq2Question: "可以退款吗？",
      faq2Answer: "是的，14天内您可以获得全额退款。请联系我们的支持服务。",
      faq3Question: "如何取消订阅？",
      faq3Answer: "您可以随时在个人账户中取消订阅。剩余天数将退款。",
      faq4Question: "可以使用哪些踏板车？",
      faq4Answer: "标准计划包括所有踏板车，高级计划还包括摩托车。",
      faq5Question: "有公司订阅吗？",
      faq5Answer: "是的，公司有特殊条款和价格。",
      faq6Question: "有折扣吗？",
      faq6Answer: "是的，3个月和12个月订阅有折扣，学生和退休人员也有特别折扣。",
      ctaTitle: "立即订阅！",
      ctaDescription: "本周首次订阅可享受50%折扣",
      ctaButton: "订阅",
      modalText: "正在处理付款..."
    },
    kk: {
      heroBadge: "✦ ҚАУІПСІЗ ТӨЛЕМ ✦",
      heroTitle: "Төлем",
      heroTitleHighlight: "және Абонемент",
      heroDescription: "Өзіңізге қолайлы абонемент жоспарын таңдап, Skilmax мүмкіндіктерін пайдаланыңыз",
      customers: "Клиенттер",
      satisfaction: "Қанағат",
      support: "Қолдау",
      plansTitle: "Абонемент",
      plansTitleHighlight: "Жоспарлары",
      plansSubtitle: "Өзіңізге ең қолайлы жоспарды таңдап, мүмкіндіктерді пайдаланыңыз",
      perMonth: "айына",
      selected: "Таңдалды",
      select: "Таңдау",
      popular: "✦ ЕҢ ТАНЫМАЛ ✦",
      basicName: "Базалық",
      standardName: "Стандартты",
      premiumName: "Премиум",
      basicFeatures: ["1 ай мерзім", "Шектеулі скутерлер (3 модель)", "Стандартты сақтандыру", "Телефон арқылы қолдау (9:00-18:00)", "60 км/күн", "Мобильді қосымша"],
      standardFeatures: ["3 ай мерзім", "Барлық скутерлер (10+ модель)", "Кеңейтілген сақтандыру", "24/7 жылдам қолдау", "Тегін жеткізу", "Маусымдық жеңілдіктер", "120 км/күн", "Мобильді қосымша", "Қала бойынша тегін жүру"],
      premiumFeatures: ["12 ай мерзім", "Премиум мотоциклдер (20+ модель)", "VIP сақтандыру", "Жеке менеджер", "Тегін жеткізу", "Арнайы акциялар", "Екі адамға тегін", "Шексіз жүріс", "Арнайы тренинг курсы", "Жылдық техникалық қызмет"],
      paymentTitle: "Төлем",
      paymentTitleHighlight: "Тәсілдері",
      paymentSubtitle: "Қолайлы төлем жүйесін таңдаңыз",
      paymeDesc: "Visa, Mastercard арқылы жылдам төлем",
      clickDesc: "Click қосымшасы арқылы бір рет басу",
      apelsinDesc: "Apelsin шотыңыздан төлем",
      humoDesc: "Humo карталары арқылы төлем",
      uzcardDesc: "Uzcard карталары арқылы төлем",
      cashDesc: "Кеңседе қолма-қол төлем",
      benefitsTitle: "Неге",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Біздің артықшылықтарымыз",
      fastDelivery: "Жылдам жеткізу",
      fastDeliveryDesc: "24 сағат ішінде тегін жеткізу",
      securePayment: "Қауіпсіз төлем",
      securePaymentDesc: "SSL сертификатымен қорғалған",
      support247: "24/7 Қолдау",
      support247Desc: "Кез келген уақытта көмек",
      moneyBack: "14 күндік кепілдік",
      moneyBackDesc: "Ақшаны қайтару мүмкіндігі",
      faqTitle: "Көп қойылатын",
      faqTitleHighlight: "сұрақтар",
      faqSubtitle: "Сізді қызықтыратын сұрақтарға жауаптар",
      faq1Question: "Төлемді қалай жүзеге асыруға болады?",
      faq1Answer: "Payme, Click, Apelsin, Humo, Uzcard немесе кеңседе қолма-қол ақша арқылы төлей аласыз. Барлық төлемдер қауіпсіз қорғалған.",
      faq2Question: "Ақшаны қайтаруға бола ма?",
      faq2Answer: "Иә, 14 күн ішінде ақшаңызды толығымен қайтара аласыз. Ол үшін біздің қолдау қызметімізге хабарласыңыз.",
      faq3Question: "Абонементті қалай болдырмауға болады?",
      faq3Answer: "Абонементті кез келген уақытта жеке кабинет арқылы болдырмауға болады. Болдырмау кезінде қалған күндер үшін ақша қайтарылады.",
      faq4Question: "Қандай скутерлерді пайдалануға болады?",
      faq4Answer: "Стандартты жоспарда барлық скутерлер, Премиум жоспарда мотоциклдер де бар.",
      faq5Question: "Заңды тұлғалар үшін де абонемент бар ма?",
      faq5Answer: "Иә, заңды тұлғалар үшін арнайы шарттар мен бағалар бар.",
      faq6Question: "Жеңілдіктер бар ма?",
      faq6Answer: "Иә, 3 айлық және 12 айлық абонементтерде жеңілдіктер бар. Сондай-ақ студенттер мен зейнеткерлер үшін арнайы жеңілдіктер қолданылады.",
      ctaTitle: "Қазір жазылыңыз!",
      ctaDescription: "Бірінші айға 50% жеңілдік тек осы аптада",
      ctaButton: "Жазылу",
      modalText: "Төлем жүргізілуде..."
    },
    ky: {
      heroBadge: "✦ КООПСУЗ ТӨЛӨМ ✦",
      heroTitle: "Төлөм",
      heroTitleHighlight: "жана Абонемент",
      heroDescription: "Өзүңүзгө ылайыктуу абонемент планын тандап, Skilmax мүмкүнчүлүктөрүн пайдаланыңыз",
      customers: "Кардарлар",
      satisfaction: "Ыраазычылык",
      support: "Колдоо",
      plansTitle: "Абонемент",
      plansTitleHighlight: "Пландары",
      plansSubtitle: "Өзүңүзгө эң ылайыктуу планы тандап, мүмкүнчүлүктөрдү пайдаланыңыз",
      perMonth: "айына",
      selected: "Тандалды",
      select: "Тандоо",
      popular: "✦ ЭҢ ТАНЫМАЛ ✦",
      basicName: "Базалык",
      standardName: "Стандарттык",
      premiumName: "Премиум",
      basicFeatures: ["1 ай мөөнөт", "Чектелген скутерлер (3 модель)", "Стандарттык камсыздандыруу", "Телефон аркылуу колдоо (9:00-18:00)", "60 км/күн", "Мобилдик тиркеме"],
      standardFeatures: ["3 ай мөөнөт", "Бардык скутерлер (10+ модель)", "Кеңейтилген камсыздандыруу", "24/7 тез колдоо", "Бекер жеткирүү", "Сезондук арзандатуулар", "120 км/күн", "Мобилдик тиркеме", "Шаар боюнча бекер жүрүү"],
      premiumFeatures: ["12 ай мөөнөт", "Премиум мотоциклдер (20+ модель)", "VIP камсыздандыруу", "Жеке менеджер", "Бекер жеткирүү", "Атайын акциялар", "Эки адамга бекер", "Чексиз жүрүү", "Атайын тренинг курсу", "Жылдык тейлөө"],
      paymentTitle: "Төлөм",
      paymentTitleHighlight: "Ыкмалары",
      paymentSubtitle: "Ыңгайлуу төлөм тутумун тандаңыз",
      paymeDesc: "Visa, Mastercard аркылуу тез төлөм",
      clickDesc: "Click колдонмосу аркылуу бир жолу басуу",
      apelsinDesc: "Apelsin эсебиңизден төлөм",
      humoDesc: "Humo карталары аркылуу төлөм",
      uzcardDesc: "Uzcard карталары аркылуу төлөм",
      cashDesc: "Кеңседе накталай төлөм",
      benefitsTitle: "Эмне үчүн",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Биздин артыкчылыктарыбыз",
      fastDelivery: "Тез жеткирүү",
      fastDeliveryDesc: "24 саат ичинде бекер жеткирүү",
      securePayment: "Коопсуз төлөм",
      securePaymentDesc: "SSL сертификаты менен корголгон",
      support247: "24/7 Колдоо",
      support247Desc: "Кандай убакытта жардам",
      moneyBack: "14 күндүк кепилдик",
      moneyBackDesc: "Акчаны кайтаруу мүмкүнчүлүгү",
      faqTitle: "Көп берилүүчү",
      faqTitleHighlight: "суроолор",
      faqSubtitle: "Сизди кызыктырган суроолорго жооптор",
      faq1Question: "Төлөмдү кантип жүзөгө ашырууга болот?",
      faq1Answer: "Payme, Click, Apelsin, Humo, Uzcard же кеңседе накталай акча аркылуу төлөй аласыз. Бардык төлөмдөр коопсуз корголгон.",
      faq2Question: "Акчаны кайтарып алууга болобу?",
      faq2Answer: "Ооба, 14 күн ичинде акчаңызды толугу менен кайтарып ала аласыз. Ал үчүн биздин колдоо кызматыбызга кайрылыңыз.",
      faq3Question: "Абонементти кантип жокко чыгарууга болот?",
      faq3Answer: "Абонементти каалаган убакта жеке кабинет аркылуу жокко чыгара аласыз. Жокко чыгарууда калган күндөр үчүн акча кайтарылат.",
      faq4Question: "Кандай скутерлерди пайдаланууга болот?",
      faq4Answer: "Стандарттык планда бардык скутерлер, Премиум планда мотоциклдер да бар.",
      faq5Question: "Юридикалык жактар үчүн да абонемент барбы?",
      faq5Answer: "Ооба, юридикалык жактар үчүн атайын шарттар жана баалар бар.",
      faq6Question: "Арзандатуулар барбы?",
      faq6Answer: "Ооба, 3 айлык жана 12 айлык абонементтерде арзандатуулар бар. Ошондой эле студенттер жана пенсионерлер үчүн атайын арзандатуулар колдонулат.",
      ctaTitle: "Азыр жазылыңыз!",
      ctaDescription: "Биринчи айга 50% арзандатуу тек ушул жумада",
      ctaButton: "Жазылуу",
      modalText: "Төлөм жүрүп жатат..."
    },
    tg: {
      heroBadge: "✦ ПАРДОХТИ БЕХАТАР ✦",
      heroTitle: "Пардохт",
      heroTitleHighlight: "ва Абонемент",
      heroDescription: "Нақшаи мувофиқи абонементро интихоб кунед ва имкониятҳои Skilmax-ро истифода баред",
      customers: "Мизоҷон",
      satisfaction: "Қаноатманди",
      support: "Дастгирӣ",
      plansTitle: "Абонемент",
      plansTitleHighlight: "Нақшаҳо",
      plansSubtitle: "Нақшаи беҳтаринро барои худ интихоб кунед ва аз имкониятҳо истифода баред",
      perMonth: "дар моҳ",
      selected: "Интихоб шуд",
      select: "Интихоб",
      popular: "✦ МАЪРУФТАРИН ✦",
      basicName: "Асосӣ",
      standardName: "Стандартӣ",
      premiumName: "Премиум",
      basicFeatures: ["Муҳлати 1 моҳ", "Скутерҳои маҳдуд (3 модел)", "Суғуртаи стандартӣ", "Дастгирии телефонӣ (9:00-18:00)", "60 км/рӯз", "Барномаи мобилӣ"],
      standardFeatures: ["Муҳлати 3 моҳ", "Ҳамаи скутерҳо (10+ модел)", "Суғуртаи васеъ", "Дастгирии 24/7", "Расонидани ройгон", "Тахфифҳои мавсимӣ", "120 км/рӯз", "Барномаи мобилӣ", "Ҳаракати ройгон дар шаҳр"],
      premiumFeatures: ["Муҳлати 12 моҳ", "Мотосиклҳои премиум (20+ модел)", "Суғуртаи VIP", "Менеҷери шахсӣ", "Расонидани ройгон", "Аксияҳои махсус", "Ройгон барои ду нафар", "Масофаи номаҳдуд", "Курси махсуси омӯзишӣ", "Хизматрасонии солона"],
      paymentTitle: "Тарзҳои",
      paymentTitleHighlight: "Пардохт",
      paymentSubtitle: "Тарзи мувофиқи пардохтро интихоб кунед",
      paymeDesc: "Пардохти зуд тавассути Visa, Mastercard",
      clickDesc: "Пардохти як кликӣ тавассути Click",
      apelsinDesc: "Пардохт аз ҳисоби Apelsin",
      humoDesc: "Пардохт тавассути кортҳои Humo",
      uzcardDesc: "Пардохт тавассути кортҳои Uzcard",
      cashDesc: "Пардохти нақдӣ дар офис",
      benefitsTitle: "Чаро",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Афзалиятҳои мо",
      fastDelivery: "Расонидани зуд",
      fastDeliveryDesc: "Расонидани ройгон дар давоми 24 соат",
      securePayment: "Пардохти бехатар",
      securePaymentDesc: "Бо сертификати SSL муҳофизат карда мешавад",
      support247: "Дастгирии 24/7",
      support247Desc: "Ёрӣ дар вақти дилхоҳ",
      moneyBack: "Кафолати 14 рӯза",
      moneyBackDesc: "Имконияти баргардонидани пул",
      faqTitle: "Саволҳои",
      faqTitleHighlight: "зуд-зуд",
      faqSubtitle: "Ҷавобҳо ба саволҳои шуморо ташвиш медиҳанд",
      faq1Question: "Чӣ тавр пардохт кардан мумкин?",
      faq1Answer: "Шумо тавассути Payme, Click, Apelsin, Humo, Uzcard ё дар офис бо пули нақд пардохт карда метавонед. Ҳамаи пардохтҳо бехатар ҳифз карда мешаванд.",
      faq2Question: "Оё пулро баргардонидан мумкин?",
      faq2Answer: "Ҳа, дар давоми 14 рӯз шумо метавонед пурра пулро баргардонед. Барои ин ба хадамоти дастгирии мо муроҷиат кунед.",
      faq3Question: "Чӣ тавр абонементро бекор кардан мумкин?",
      faq3Answer: "Шумо метавонед дар ҳар вақт абонементро тавассути кабинети шахсӣ бекор кунед. Ҳангоми бекоркунӣ пули рӯзҳои боқимонда баргардонида мешавад.",
      faq4Question: "Бо кадом скутерҳо истифода бурдан мумкин?",
      faq4Answer: "Дар нақшаи Стандартӣ ҳамаи скутерҳо, дар нақшаи Премиум мотосиклҳо низ мавҷуданд.",
      faq5Question: "Оё барои шахсони ҳуқуқӣ низ абонемент мавҷуд аст?",
      faq5Answer: "Ҳа, барои шахсони ҳуқуқӣ шартҳо ва нархҳои махсус мавҷуданд.",
      faq6Question: "Оё тахфифҳо мавҷуданд?",
      faq6Answer: "Ҳа, тахфифҳо барои абонементҳои 3 моҳа ва 12 моҳа мавҷуданд. Инчунин барои донишҷӯён ва нафақагирон тахфифҳои махсус амал мекунанд.",
      ctaTitle: "Ҳозир обуна шавед!",
      ctaDescription: "50% тахфиф барои моҳи аввал танҳо дар ин ҳафта",
      ctaButton: "Обуна шудан",
      modalText: "Пардохт иҷро мешавад..."
    },
    tr: {
      heroBadge: "✦ GÜVENLİ ÖDEME ✦",
      heroTitle: "Ödeme",
      heroTitleHighlight: "ve Abonelik",
      heroDescription: "Size uygun abonelik planını seçin ve Skilmax fırsatlarından yararlanın",
      customers: "Müşteri",
      satisfaction: "Memnuniyet",
      support: "Destek",
      plansTitle: "Abonelik",
      plansTitleHighlight: "Planları",
      plansSubtitle: "Kendiniz için en iyi planı seçin ve avantajlardan yararlanın",
      perMonth: "aylık",
      selected: "Seçildi",
      select: "Seç",
      popular: "✦ EN POPÜLER ✦",
      basicName: "Temel",
      standardName: "Standart",
      premiumName: "Premium",
      basicFeatures: ["1 aylık süre", "Sınırlı scooterlar (3 model)", "Standart sigorta", "Telefon desteği (9:00-18:00)", "60 km/gün", "Mobil uygulama"],
      standardFeatures: ["3 aylık süre", "Tüm scooterlar (10+ model)", "Genişletilmiş sigorta", "7/24 hızlı destek", "Ücretsiz teslimat", "Mevsimsel indirimler", "120 km/gün", "Mobil uygulama", "Şehirde ücretsiz hareket"],
      premiumFeatures: ["12 aylık süre", "Premium motosikletler (20+ model)", "VIP sigorta", "Kişisel yönetici", "Ücretsiz teslimat", "Özel promosyonlar", "İki kişi için ücretsiz", "Sınırsız kilometre", "Özel eğitim kursu", "Yıllık bakım"],
      paymentTitle: "Ödeme",
      paymentTitleHighlight: "Yöntemleri",
      paymentSubtitle: "Uygun ödeme yöntemini seçin",
      paymeDesc: "Visa, Mastercard ile hızlı ödeme",
      clickDesc: "Click ile tek tıklamalı ödeme",
      apelsinDesc: "Apelsin hesabınızdan ödeme",
      humoDesc: "Humo kartları ile ödeme",
      uzcardDesc: "Uzcard kartları ile ödeme",
      cashDesc: "Ofiste nakit ödeme",
      benefitsTitle: "Neden",
      benefitsTitleHighlight: "Skilmax?",
      benefitsSubtitle: "Avantajlarımız",
      fastDelivery: "Hızlı teslimat",
      fastDeliveryDesc: "24 saat içinde ücretsiz teslimat",
      securePayment: "Güvenli ödeme",
      securePaymentDesc: "SSL sertifikası ile korunuyor",
      support247: "7/24 Destek",
      support247Desc: "Her zaman yardım",
      moneyBack: "14 günlük garanti",
      moneyBackDesc: "Para iade garantisi",
      faqTitle: "Sık Sorulan",
      faqTitleHighlight: "Sorular",
      faqSubtitle: "Sizi ilgilendiren sorulara yanıtlar",
      faq1Question: "Ödeme nasıl yapılır?",
      faq1Answer: "Payme, Click, Apelsin, Humo, Uzcard veya ofiste nakit olarak ödeme yapabilirsiniz. Tüm ödemeler güvenli bir şekilde korunmaktadır.",
      faq2Question: "Para iadesi alabilir miyim?",
      faq2Answer: "Evet, 14 gün içinde paranızı tamamen geri alabilirsiniz. Bunun için destek hizmetimize başvurun.",
      faq3Question: "Abonelik nasıl iptal edilir?",
      faq3Answer: "Aboneliğinizi istediğiniz zaman kişisel hesabınızdan iptal edebilirsiniz. İptal edildiğinde kalan günlerin ücreti iade edilir.",
      faq4Question: "Hangi scooterları kullanabilirim?",
      faq4Answer: "Standart planda tüm scooterlar, Premium planda ayrıca motosikletler de mevcuttur.",
      faq5Question: "Tüzel kişiler için abonelik var mı?",
      faq5Answer: "Evet, tüzel kişiler için özel koşullar ve fiyatlar mevcuttur.",
      faq6Question: "İndirimler var mı?",
      faq6Answer: "Evet, 3 aylık ve 12 aylık aboneliklerde indirimler mevcuttur. Ayrıca öğrenciler ve emekliler için özel indirimler geçerlidir.",
      ctaTitle: "Şimdi abone olun!",
      ctaDescription: "İlk ay için %50 indirim sadece bu hafta",
      ctaButton: "Abone Ol",
      modalText: "Ödeme işlemi yapılıyor..."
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

  const plans = [
    {
      id: 'basic',
      name: t.basicName,
      price: '499,000',
      period: t.perMonth,
      icon: '🛵',
      color: '#4caf50',
      features: t.basicFeatures,
      popular: false
    },
    {
      id: 'standard',
      name: t.standardName,
      price: '899,000',
      period: t.perMonth,
      icon: '🏍️',
      color: '#ff4444',
      features: t.standardFeatures,
      popular: true
    },
    {
      id: 'premium',
      name: t.premiumName,
      price: '1,499,000',
      period: t.perMonth,
      icon: '🏍️💨',
      color: '#ff8844',
      features: t.premiumFeatures,
      popular: false
    }
  ]

  const paymentMethods = [
    { id: 'payme', name: 'Payme', icon: '💳', color: '#00bfff', description: t.paymeDesc },
    { id: 'click', name: 'Click', icon: '🖱️', color: '#00a86b', description: t.clickDesc },
    { id: 'apelsin', name: 'Apelsin', icon: '🍊', color: '#ff6600', description: t.apelsinDesc },
    { id: 'humo', name: 'Humo', icon: '🏦', color: '#0055ff', description: t.humoDesc },
    { id: 'uzcard', name: 'Uzcard', icon: '💎', color: '#2ecc71', description: t.uzcardDesc },
    { id: 'cash', name: t.cashDesc.split(' ')[0], icon: '💵', color: '#f1c40f', description: t.cashDesc }
  ]

  const faqs = [
    { question: t.faq1Question, answer: t.faq1Answer },
    { question: t.faq2Question, answer: t.faq2Answer },
    { question: t.faq3Question, answer: t.faq3Answer },
    { question: t.faq4Question, answer: t.faq4Answer },
    { question: t.faq5Question, answer: t.faq5Answer },
    { question: t.faq6Question, answer: t.faq6Answer }
  ]

  const handlePlanSelect = (planId) => setSelectedPlan(planId)
  const handlePaymentSelect = (paymentId) => setSelectedPayment(paymentId)

  const handleSubscribe = () => {
    setShowModal(true)
    setTimeout(() => {
      setShowModal(false)
      alert(`Siz ${plans.find(p => p.id === selectedPlan)?.name} rejasiga obuna bo'ldingiz! Tez orada siz bilan bog'lanamiz.`)
    }, 2000)
  }

  return (
    <div className="oplata-page">
      {/* Hero Section */}
      <div className="oplata-hero">
        <div className="hero-particles">
          <div className="hero-particle"></div>
          <div className="hero-particle"></div>
          <div className="hero-particle"></div>
          <div className="hero-particle"></div>
        </div>
        <div className="oplata-hero-content">
          <div className="hero-badge animate">✦ {t.heroBadge} ✦</div>
          <h1 className="hero-title">
            <span className="title-word">{t.heroTitle}</span>
            <span className="title-word highlight"> {t.heroTitleHighlight}</span>
          </h1>
          <p className="hero-description">{t.heroDescription}</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">5000+</span>
              <span className="stat-label">{t.customers}</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">{t.satisfaction}</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">{t.support}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="plans-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.plansTitle} <span>{t.plansTitleHighlight}</span></h2>
            <p>{t.plansSubtitle}</p>
          </div>
          
          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div 
                key={plan.id} 
                className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
                onClick={() => handlePlanSelect(plan.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && <div className="popular-badge">{t.popular}</div>}
                <div className="plan-glow" style={{ background: `radial-gradient(circle, ${plan.color}20, transparent)` }}></div>
                <div className="plan-icon">{plan.icon}</div>
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">/{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <svg className="check-icon" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`plan-btn ${selectedPlan === plan.id ? 'active' : ''}`}>
                  {selectedPlan === plan.id ? `✅ ${t.selected}` : t.select}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Methods Section */}
      <div className="payment-methods-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.paymentTitle} <span>{t.paymentTitleHighlight}</span></h2>
            <p>{t.paymentSubtitle}</p>
          </div>
          
          <div className="payment-grid">
            {paymentMethods.map((method, index) => (
              <div 
                key={method.id}
                className={`payment-card ${selectedPayment === method.id ? 'selected' : ''}`}
                onClick={() => handlePaymentSelect(method.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="payment-card-inner">
                  <div className="payment-icon" style={{ background: `${method.color}20`, color: method.color }}>
                    {method.icon}
                  </div>
                  <div className="payment-info">
                    <h4>{method.name}</h4>
                    <p>{method.description}</p>
                  </div>
                  {selectedPayment === method.id && (
                    <div className="payment-check">
                      <svg viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="benefits-section">
        <div className="container">
          <div className="benefits-wrapper">
            <div className="benefits-header">
              <h2>{t.benefitsTitle} <span>{t.benefitsTitleHighlight}</span></h2>
              <p>{t.benefitsSubtitle}</p>
            </div>
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🚀</div>
                <h4>{t.fastDelivery}</h4>
                <p>{t.fastDeliveryDesc}</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🔒</div>
                <h4>{t.securePayment}</h4>
                <p>{t.securePaymentDesc}</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">💬</div>
                <h4>{t.support247}</h4>
                <p>{t.support247Desc}</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🔄</div>
                <h4>{t.moneyBack}</h4>
                <p>{t.moneyBackDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.faqTitle} <span>{t.faqTitleHighlight}</span></h2>
            <p>{t.faqSubtitle}</p>
          </div>
          
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="faq-question">
                  <div className="faq-number">{(index + 1).toString().padStart(2, '0')}</div>
                  <h4>{faq.question}</h4>
                </div>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="container">
          <div className="cta-wrapper">
            <div className="cta-content">
              <div className="cta-icon">✨</div>
              <h3>{t.ctaTitle}</h3>
              <p>{t.ctaDescription}</p>
              <button className="cta-btn" onClick={handleSubscribe}>
                <span>{t.ctaButton}</span>
                <svg viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-loader"></div>
            <p>{t.modalText}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Oplata