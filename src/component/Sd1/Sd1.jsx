// Home3.jsx - To'liq versiya (Zakazlar modalda ko'rinadi, Sotib olingan mahsulotlar chiqadi)
import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import "./Sd1.css"

const Home3 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState('uz')
  const [openCategory, setOpenCategory] = useState(null)
  const [openProductsDropdown, setOpenProductsDropdown] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showCartModal, setShowCartModal] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [showLangDropdown, setShowLangDropdown] = useState(false)
  const [userData, setUserData] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [orders, setOrders] = useState([])
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [authError, setAuthError] = useState('')
  const [showOrderSuccess, setShowOrderSuccess] = useState(false)
  const location = useLocation()

  // 8 ta til
  const languages = [
    { code: 'uz', name: 'Oʻzbekcha', native: 'Oʻzbekcha', flag: '🇺🇿', direction: 'ltr' },
    { code: 'ru', name: 'Русский', native: 'Русский', flag: '🇷🇺', direction: 'ltr' },
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', direction: 'ltr' },
    { code: 'zh', name: '中文', native: '中文', flag: '🇨🇳', direction: 'ltr' },
    { code: 'kk', name: 'Қазақша', native: 'Қазақша', flag: '🇰🇿', direction: 'ltr' },
    { code: 'ky', name: 'Кыргызча', native: 'Кыргызча', flag: '🇰🇬', direction: 'ltr' },
    { code: 'tg', name: 'Тоҷикӣ', native: 'Тоҷикӣ', flag: '🇹🇯', direction: 'ltr' },
    { code: 'tr', name: 'Türkçe', native: 'Türkçe', flag: '🇹🇷', direction: 'ltr' }
  ]

  const translations = {
    uz: {
      menu: "MENU", close: "Yopish", home: "Bosh Sahifa", shop: "Magazin",
      payment: "To'lov", delivery: "Yetkazib Berish", contacts: "Kontaktlar",
      about: "Biz Haqimizda", promotions: "Aksiyalar", cart: "Savat",
      wishlist: "Sevimlilar", profile: "Profil", settings: "Sozlamalar",
      logout: "Chiqish", products: "Mahsulotlar", allProducts: "Barcha mahsulotlar",
      motorcycles: "Mototsikllar", scooters: "Skuterlar", electric: "Elektro skuterlar",
      accessories: "Aksessuarlar", login: "Kirish", register: "Ro'yxatdan o'tish",
      name: "Ism", email: "Email", password: "Parol",
      loginTitle: "Hisobingizga kiring", registerTitle: "Yangi hisob yarating",
      noAccount: "Hisobingiz yo'qmi?", hasAccount: "Hisobingiz bormi?",
      registerNow: "Ro'yxatdan o'ting", loginNow: "Kiring", orders: "Buyurtmalarim",
      totalOrders: "Jami buyurtmalar", noOrders: "Hali buyurtma berilmagan",
      language: "Til", orderDate: "Sana", orderProduct: "Mahsulot", 
      orderQuantity: "Miqdor", orderTotal: "Summa", orderStatus: "Holati",
      close: "Yopish", myCart: "Mening Savatim", emptyCart: "Savat bo'sh", 
      total: "Jami", checkout: "Rasmiylashtirish", orderPlaced: "Buyurtma qabul qilindi!",
      phone: "Telefon", orderSuccess: "Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog'lanamiz.",
      statusPending: "Jarayonda", statusShipped: "Yetkazilmoqda", statusDelivered: "Yetkazib berildi",
      statusProcessing: "Tayyorlanmoqda", statusCancelled: "Bekor qilindi",
      buy: "Sotib olish", addedToCart: "Savatga qo'shildi!", remove: "O'chirish"
    },
    ru: {
      menu: "МЕНЮ", close: "ЗАКРЫТЬ", home: "Главная", shop: "Магазин",
      payment: "Оплата", delivery: "Доставка", contacts: "Контакты",
      about: "О нас", promotions: "Акции", cart: "Корзина",
      wishlist: "Избранное", profile: "Профиль", settings: "Настройки",
      logout: "Выход", products: "Товары", allProducts: "Все товары",
      motorcycles: "Мотоциклы", scooters: "Скутеры", electric: "Электроскутеры",
      accessories: "Аксессуары", login: "Вход", register: "Регистрация",
      name: "Имя", email: "Email", password: "Пароль",
      loginTitle: "Войдите в аккаунт", registerTitle: "Создайте аккаунт",
      noAccount: "Нет аккаунта?", hasAccount: "Есть аккаунт?",
      registerNow: "Зарегистрируйтесь", loginNow: "Войдите", orders: "Мои заказы",
      totalOrders: "Всего заказов", noOrders: "Заказов пока нет",
      language: "Язык", orderDate: "Дата", orderProduct: "Товар",
      orderQuantity: "Количество", orderTotal: "Сумма", orderStatus: "Статус",
      close: "Закрыть", myCart: "Моя корзина", emptyCart: "Корзина пуста",
      total: "Итого", checkout: "Оформить", orderPlaced: "Заказ принят!",
      phone: "Телефон", orderSuccess: "Ваш заказ успешно принят! Мы свяжемся с вами в ближайшее время.",
      statusPending: "В процессе", statusShipped: "Доставляется", statusDelivered: "Доставлен",
      statusProcessing: "Готовится", statusCancelled: "Отменён",
      buy: "Купить", addedToCart: "Добавлено в корзину!", remove: "Удалить"
    },
    en: {
      menu: "MENU", close: "CLOSE", home: "Home", shop: "Shop",
      payment: "Payment", delivery: "Delivery", contacts: "Contacts",
      about: "About Us", promotions: "Promotions", cart: "Cart",
      wishlist: "Wishlist", profile: "Profile", settings: "Settings",
      logout: "Logout", products: "Products", allProducts: "All Products",
      motorcycles: "Motorcycles", scooters: "Scooters", electric: "Electric Scooters",
      accessories: "Accessories", login: "Login", register: "Register",
      name: "Name", email: "Email", password: "Password",
      loginTitle: "Login to your account", registerTitle: "Create new account",
      noAccount: "Don't have an account?", hasAccount: "Already have an account?",
      registerNow: "Register now", loginNow: "Login now", orders: "My Orders",
      totalOrders: "Total Orders", noOrders: "No orders yet",
      language: "Language", orderDate: "Date", orderProduct: "Product",
      orderQuantity: "Quantity", orderTotal: "Total", orderStatus: "Status",
      close: "Close", myCart: "My Cart", emptyCart: "Cart is empty",
      total: "Total", checkout: "Checkout", orderPlaced: "Order placed!",
      phone: "Phone", orderSuccess: "Your order has been placed successfully! We will contact you shortly.",
      statusPending: "Pending", statusShipped: "Shipped", statusDelivered: "Delivered",
      statusProcessing: "Processing", statusCancelled: "Cancelled",
      buy: "Buy", addedToCart: "Added to cart!", remove: "Remove"
    },
    zh: {
      menu: "菜单", close: "关闭", home: "首页", shop: "商店",
      payment: "支付", delivery: "配送", contacts: "联系方式",
      about: "关于我们", promotions: "促销活动", cart: "购物车",
      wishlist: "收藏夹", profile: "个人资料", settings: "设置",
      logout: "退出", products: "产品", allProducts: "所有产品",
      motorcycles: "摩托车", scooters: "踏板车", electric: "电动滑板车",
      accessories: "配件", login: "登录", register: "注册",
      name: "姓名", email: "邮箱", password: "密码",
      loginTitle: "登录您的账户", registerTitle: "创建新账户",
      noAccount: "没有账户？", hasAccount: "已有账户？",
      registerNow: "立即注册", loginNow: "立即登录", orders: "我的订单",
      totalOrders: "总订单数", noOrders: "暂无订单",
      language: "语言", orderDate: "日期", orderProduct: "产品",
      orderQuantity: "数量", orderTotal: "总额", orderStatus: "状态",
      close: "关闭", myCart: "我的购物车", emptyCart: "购物车是空的",
      total: "总计", checkout: "结账", orderPlaced: "订单已提交！",
      phone: "电话", orderSuccess: "您的订单已成功提交！我们将尽快与您联系。",
      statusPending: "处理中", statusShipped: "运输中", statusDelivered: "已送达",
      statusProcessing: "准备中", statusCancelled: "已取消",
      buy: "购买", addedToCart: "已添加到购物车！", remove: "删除"
    },
    kk: {
      menu: "МӘЗІРІ", close: "ЖАБУ", home: "Басты бет", shop: "Дүкен",
      payment: "Төлем", delivery: "Жеткізу", contacts: "Байланыс",
      about: "Біз туралы", promotions: "Акциялар", cart: "Себет",
      wishlist: "Таңдамалы", profile: "Профиль", settings: "Баптаулар",
      logout: "Шығу", products: "Өнімдер", allProducts: "Барлық өнімдер",
      motorcycles: "Мотоциклдер", scooters: "Скутерлер", electric: "Электровелосипедтер",
      accessories: "Аксессуарлар", login: "Кіру", register: "Тіркелу",
      name: "Аты", email: "Электрондық пошта", password: "Құпия сөз",
      loginTitle: "Тіркелгіңізге кіріңіз", registerTitle: "Жаңа тіркелгі жасаңыз",
      noAccount: "Тіркелгіңіз жоқ па?", hasAccount: "Тіркелгіңіз бар ма?",
      registerNow: "Тіркеліңіз", loginNow: "Кіріңіз", orders: "Тапсырыстарым",
      totalOrders: "Барлық тапсырыс", noOrders: "Әзірге тапсырыс жоқ",
      language: "Тіл", orderDate: "Күні", orderProduct: "Өнім",
      orderQuantity: "Саны", orderTotal: "Сомасы", orderStatus: "Күйі",
      close: "Жабу", myCart: "Менің себетім", emptyCart: "Себет бос",
      total: "Барлығы", checkout: "Ресімдеу", orderPlaced: "Тапсырыс қабылданды!",
      phone: "Телефон", orderSuccess: "Тапсырысыңыз сәтті қабылданды! Біз сізбен жақын арада байланысамыз.",
      statusPending: "Жүруде", statusShipped: "Жеткізілуде", statusDelivered: "Жеткізілді",
      statusProcessing: "Дайындалуда", statusCancelled: "Болдырмау",
      buy: "Сатып алу", addedToCart: "Себетке қосылды!", remove: "Жою"
    },
    ky: {
      menu: "МЕНЮ", close: "ЖАБУУ", home: "Башкы бет", shop: "Дүкөн",
      payment: "Төлөм", delivery: "Жеткирүү", contacts: "Байланыштар",
      about: "Биз жөнүндө", promotions: "Акциялар", cart: "Себет",
      wishlist: "Сүйүктүүлөр", profile: "Профиль", settings: "Орнотуулар",
      logout: "Чыгуу", products: "Продукциялар", allProducts: "Бардык продукциялар",
      motorcycles: "Мотоциклдер", scooters: "Скутерлер", electric: "Электро скутерлер",
      accessories: "Аксессуарлар", login: "Кирүү", register: "Катталуу",
      name: "Аты", email: "Электрондук почта", password: "Сыр сөз",
      loginTitle: "Каттоо эсебиңизге кириңиз", registerTitle: "Жаңы каттоо эсебин түзүңүз",
      noAccount: "Каттоо эсебиңиз жокпу?", hasAccount: "Каттоо эсебиңиз барбы?",
      registerNow: "Катталыңыз", loginNow: "Кириңиз", orders: "Заказдарым",
      totalOrders: "Жалпы заказ", noOrders: "Азырынча заказ жок",
      language: "Тил", orderDate: "Дата", orderProduct: "Продукт",
      orderQuantity: "Саны", orderTotal: "Сумма", orderStatus: "Абалы",
      close: "Жабуу", myCart: "Менин себетим", emptyCart: "Себет бош",
      total: "Баары", checkout: "Ресімдөө", orderPlaced: "Заказ кабыл алынды!",
      phone: "Телефон", orderSuccess: "Заказыңыз ийгиликтүү кабыл алынды! Биз сизге жакын арада байланышабыз.",
      statusPending: "Жүрүүдө", statusShipped: "Жеткирилүүдө", statusDelivered: "Жеткирилди",
      statusProcessing: "Даярдалууда", statusCancelled: "Жокко чыгарылды",
      buy: "Сатып алуу", addedToCart: "Себетке кошулду!", remove: "Өчүрүү"
    },
    tg: {
      menu: "МЕНЮ", close: "ПӮШ", home: "Саҳифаи асосӣ", shop: "Мағоза",
      payment: "Пардохт", delivery: "Расонидан", contacts: "Тамос",
      about: "Дар бораи мо", promotions: "Аксияҳо", cart: "Сабад",
      wishlist: "Хостҳо", profile: "Профил", settings: "Танзимот",
      logout: "Бароед", products: "Молҳо", allProducts: "Ҳамаи молҳо",
      motorcycles: "Мотосиклҳо", scooters: "Скутерҳо", electric: "Скутерҳои барқӣ",
      accessories: "Акссесуарҳо", login: "Ворид шавед", register: "Сабти ном",
      name: "Ном", email: "Почта", password: "Рамз",
      loginTitle: "Ба ҳисоби худ ворид шавед", registerTitle: "Ҳисоби нав созед",
      noAccount: "Ҳисоб надоред?", hasAccount: "Ҳисоб доред?",
      registerNow: "Сабти ном кунед", loginNow: "Ворид шавед", orders: "Фармоишҳо",
      totalOrders: "Ҳамагӣ фармоиш", noOrders: "Ҳоло фармоиш нест",
      language: "Забон", orderDate: "Сана", orderProduct: "Мол",
      orderQuantity: "Миқдор", orderTotal: "Маблағ", orderStatus: "Ҳолат",
      close: "Пӯш", myCart: "Сабади ман", emptyCart: "Сабад холӣ аст",
      total: "Ҳамагӣ", checkout: "Тасдиқ", orderPlaced: "Фармоиш қабул карда шуд!",
      phone: "Телефон", orderSuccess: "Фармоиши шумо бомуваффақият қабул карда шуд! Мо ба наздикӣ бо шумо тамос хоҳем гирифт.",
      statusPending: "Дар ҷараён", statusShipped: "Дар ҳоли расонидан", statusDelivered: "Расонида шуд",
      statusProcessing: "Тайёр карда мешавад", statusCancelled: "Бекор карда шуд",
      buy: "Харидан", addedToCart: "Ба сабад илова карда шуд!", remove: "Тоза кардан"
    },
    tr: {
      menu: "MENÜ", close: "KAPAT", home: "Ana Sayfa", shop: "Mağaza",
      payment: "Ödeme", delivery: "Teslimat", contacts: "İletişim",
      about: "Hakkımızda", promotions: "Kampanyalar", cart: "Sepet",
      wishlist: "Favoriler", profile: "Profil", settings: "Ayarlar",
      logout: "Çıkış", products: "Ürünler", allProducts: "Tüm Ürünler",
      motorcycles: "Motosikletler", scooters: "Scooterlar", electric: "Elektrikli Scooterlar",
      accessories: "Aksesuarlar", login: "Giriş", register: "Kayıt Ol",
      name: "İsim", email: "E-posta", password: "Şifre",
      loginTitle: "Hesabınıza giriş yapın", registerTitle: "Yeni hesap oluşturun",
      noAccount: "Hesabınız yok mu?", hasAccount: "Hesabınız var mı?",
      registerNow: "Kayıt olun", loginNow: "Giriş yapın", orders: "Siparişlerim",
      totalOrders: "Toplam sipariş", noOrders: "Henüz sipariş yok",
      language: "Dil", orderDate: "Tarih", orderProduct: "Ürün",
      orderQuantity: "Adet", orderTotal: "Toplam", orderStatus: "Durum",
      close: "Kapat", myCart: "Sepetim", emptyCart: "Sepet boş",
      total: "Toplam", checkout: "Ödeme Yap", orderPlaced: "Sipariş alındı!",
      phone: "Telefon", orderSuccess: "Siparişiniz başarıyla alındı! En kısa sürede sizinle iletişime geçeceğiz.",
      statusPending: "İşlemde", statusShipped: "Kargoda", statusDelivered: "Teslim Edildi",
      statusProcessing: "Hazırlanıyor", statusCancelled: "İptal Edildi",
      buy: "Satın Al", addedToCart: "Sepete eklendi!", remove: "Kaldır"
    }
  }

  // Load user from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('site-language') || 'uz'
    setLanguage(savedLang)
    
    const savedUser = localStorage.getItem('skilmax_user')
    const savedCart = localStorage.getItem('skilmax_cart')
    const savedOrders = localStorage.getItem('skilmax_orders')
    
    if (savedUser) {
      setUserData(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    }
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }

    const handleScroll = () => setScrolled(window.scrollY > 50)
    const handleResize = () => setIsMobile(window.innerWidth <= 768)

    // Listen for add to cart event from Products page
    const handleAddToCart = (event) => {
      if (event.detail) {
        const newItem = event.detail
        setCartItems(prev => {
          const existing = prev.find(item => item.id === newItem.id && item.color === newItem.color)
          let updated
          if (existing) {
            updated = prev.map(item => 
              item.id === newItem.id && item.color === newItem.color
                ? { ...item, quantity: item.quantity + newItem.quantity }
                : item
            )
          } else {
            updated = [...prev, newItem]
          }
          localStorage.setItem('skilmax_cart', JSON.stringify(updated))
          // Show notification
          const notification = document.createElement('div')
          notification.textContent = t.addedToCart
          notification.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#ff4444;color:#fff;padding:12px 20px;border-radius:30px;z-index:3000;animation:fadeOut 2s forwards'
          document.body.appendChild(notification)
          setTimeout(() => notification.remove(), 2000)
          return updated
        })
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('addToCart', handleAddToCart)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('addToCart', handleAddToCart)
    }
  }, [])

  const t = translations[language] || translations.uz
  const currentLang = languages.find(l => l.code === language) || languages[0]

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'unset'
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    document.body.style.overflow = 'unset'
  }

  const changeLanguage = (lang) => {
    setLanguage(lang)
    localStorage.setItem('site-language', lang)
    window.dispatchEvent(new Event('languageChanged'))
    setShowLangDropdown(false)
  }

  const handleAuth = () => {
    if (!authForm.email || !authForm.password) {
      setAuthError(t.email + ' va ' + t.password + ' kiritilishi shart')
      return
    }

    if (authMode === 'register') {
      if (authForm.password.length < 4) {
        setAuthError('Parol kamida 4 belgidan iborat bo\'lishi kerak')
        return
      }
      
      const newUser = {
        id: Date.now(),
        name: authForm.name || authForm.email.split('@')[0],
        email: authForm.email,
        password: authForm.password,
        registeredAt: new Date().toISOString()
      }
      
      localStorage.setItem('skilmax_user', JSON.stringify(newUser))
      setUserData(newUser)
      setIsLoggedIn(true)
      setAuthError('')
      setShowAuthModal(false)
      setAuthForm({ name: '', email: '', password: '' })
    } else {
      const savedUser = localStorage.getItem('skilmax_user')
      if (savedUser) {
        const user = JSON.parse(savedUser)
        if (user.email === authForm.email && user.password === authForm.password) {
          setUserData(user)
          setIsLoggedIn(true)
          setAuthError('')
          setShowAuthModal(false)
          setAuthForm({ name: '', email: '', password: '' })
        } else {
          setAuthError('Email yoki parol noto\'g\'ri')
        }
      } else {
        setAuthError('Foydalanuvchi topilmadi. Iltimos, ro\'yxatdan o\'ting')
      }
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserData(null)
    setCartItems([])
    localStorage.removeItem('skilmax_user')
    localStorage.removeItem('skilmax_cart')
    closeMenu()
  }

  // Remove item from cart
  const removeFromCart = (itemId, color) => {
    const updated = cartItems.filter(item => !(item.id === itemId && item.color === color))
    setCartItems(updated)
    localStorage.setItem('skilmax_cart', JSON.stringify(updated))
  }

  // Update quantity in cart
  const updateQuantity = (itemId, color, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId, color)
      return
    }
    const updated = cartItems.map(item =>
      item.id === itemId && item.color === color
        ? { ...item, quantity: newQuantity }
        : item
    )
    setCartItems(updated)
    localStorage.setItem('skilmax_cart', JSON.stringify(updated))
  }

  // Get total price
  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }

  // Place order
  const placeOrder = (customerInfo) => {
    if (!customerInfo.name || !customerInfo.phone) {
      alert(t.name + ' va ' + t.phone + ' kiritilishi shart!')
      return false
    }

    const newOrders = cartItems.map(item => ({
      id: Date.now() + Math.random(),
      productName: item.name,
      color: item.color,
      quantity: item.quantity,
      price: item.price,
      total: item.price * item.quantity,
      image: item.image,
      date: new Date().toISOString(),
      status: 'pending',
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerEmail: customerInfo.email || ''
    }))

    const updatedOrders = [...newOrders, ...orders]
    setOrders(updatedOrders)
    localStorage.setItem('skilmax_orders', JSON.stringify(updatedOrders))
    
    // Clear cart
    setCartItems([])
    localStorage.setItem('skilmax_cart', JSON.stringify([]))
    
    return true
  }

  // Submit order from cart modal
  const [orderForm, setOrderForm] = useState({ name: '', phone: '', email: '' })
  const [orderLoading, setOrderLoading] = useState(false)

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert(t.emptyCart)
      return
    }
    if (!orderForm.name || !orderForm.phone) {
      alert(t.name + ' va ' + t.phone + ' kiritilishi shart!')
      return
    }
    
    setOrderLoading(true)
    const success = placeOrder(orderForm)
    setOrderLoading(false)
    
    if (success) {
      setShowOrderSuccess(true)
      setOrderForm({ name: '', phone: '', email: '' })
      setTimeout(() => {
        setShowOrderSuccess(false)
        setShowCartModal(false)
      }, 2000)
    }
  }

  const categories = [
    { id: 'motorcycles', name: t.motorcycles, icon: '🏍️', desc: 'Sport, Cruiser, Touring, Enduro' },
    { id: 'scooters', name: t.scooters, icon: '🛵', desc: 'Classic, Modern, Premium' },
    { id: 'electric', name: t.electric, icon: '⚡', desc: 'Eco-friendly, Smart, Fast Charging' },
    { id: 'accessories', name: t.accessories, icon: '🧤', desc: 'Helmets, Clothing, Parts' }
  ]

  const handleProductsMouseEnter = () => !isMobile && setOpenProductsDropdown(true)
  const handleProductsMouseLeave = () => !isMobile && setOpenProductsDropdown(false)
  const toggleMobileCategory = () => setOpenCategory(openCategory === 'products' ? null : 'products')
  const isActive = (path) => location.pathname === path

  // Get order status text and color
  const getStatusInfo = (status) => {
    const statusMap = {
      pending: { text: t.statusPending, color: '#ffa400' },
      processing: { text: t.statusProcessing, color: '#00aaff' },
      shipped: { text: t.statusShipped, color: '#44ccff' },
      delivered: { text: t.statusDelivered, color: '#44ff88' },
      cancelled: { text: t.statusCancelled, color: '#ff4444' }
    }
    return statusMap[status] || { text: t.statusPending, color: '#ffa400' }
  }

  return (
    <div className="home3-container">
      <div className="bg-gradient"></div>
      <div className="animated-bg"></div>
      
      {/* TOP BAR */}
      <div className={`top-bar ${scrolled ? 'scrolled' : ''}`}>
        <button className="menu-btn" onClick={toggleMenu}>
          <div className="menu-icon"><span></span><span></span><span></span></div>
          <span className="menu-btn-text">{t.menu}</span>
        </button>
        
        <Link to="/" className="logo">
          <div className="jogo-icon"><img src="./skil.jpg" alt="" width={"40px"}/></div>
          <span className="logo-text">Skilmax</span>
        </Link>
        
        <div className="right-icons">
          {/* Desktop Language Selector */}
          <div className="lang-selector-wrapper desktop-only">
            <button className="lang-selector-btn" onClick={() => setShowLangDropdown(!showLangDropdown)}>
              <span>{currentLang.flag}</span> <span>{currentLang.code.toUpperCase()}</span> <span className="dropdown-arrow">▼</span>
            </button>
            {showLangDropdown && (
              <div className="lang-dropdown">
                {languages.map(lang => (
                  <button key={lang.code} onClick={() => changeLanguage(lang.code)} className={`lang-dropdown-item ${language === lang.code ? 'active' : ''}`}>
                    <span>{lang.flag}</span> <span>{lang.native}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="icon-btn search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
          
          <div className="icon-btn wishlist-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span className="badge">0</span>
          </div>
          
          {/* Cart Button - Opens Cart Modal */}
          <div className="icon-btn cart-btn" onClick={() => setShowCartModal(true)} style={{ cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="badge">{cartItems.reduce((s, i) => s + i.quantity, 0)}</span>
          </div>
          
          {/* Profile Button - Shows Orders */}
          {isLoggedIn ? (
            <button className="icon-btn profile-btn" onClick={() => {}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              </svg>
            </button>
          ) : (
            <button className="icon-btn login-btn" onClick={() => setShowAuthModal(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* DESKTOP NAVIGATION */}
      {!isMobile && (
        <div className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
          <div className="nav-container">
            <div className="nav-links">
              <Link to="/" className={`nav-link-item ${isActive('/') ? 'active' : ''}`}><span className="nav-icon">🏠</span><span>{t.home}</span></Link>
              
              <div className="nav-dropdown-wrapper" onMouseEnter={handleProductsMouseEnter} onMouseLeave={handleProductsMouseLeave}>
                <Link to="/magazin" className="nav-link-item dropdown-toggle"><span className="nav-icon">📦</span><span>{t.products}</span><span className="dropdown-arrow">▼</span></Link>
                <div className={`products-mega-dropdown ${openProductsDropdown ? 'show' : ''}`}>
                  <div className="mega-dropdown-container">
                    <div className="mega-dropdown-header"><h3>{t.products}</h3><Link to="/magazin" className="view-all">{t.allProducts} →</Link></div>
                    <div className="mega-dropdown-grid">
                      {categories.map(cat => (<Link key={cat.id} to="/magazin" className="mega-dropdown-item"><div className="item-icon-large">{cat.icon}</div><div className="item-info"><h4>{cat.name}</h4><p>{cat.desc}</p></div></Link>))}
                    </div>
                  </div>
                </div>
              </div>

              <Link to="/oplata" className={`nav-link-item ${isActive('/oplata') ? 'active' : ''}`}><span className="nav-icon">💳</span><span>{t.payment}</span></Link>
              <Link to="/yetkazibberish" className={`nav-link-item ${isActive('/yetkazibberish') ? 'active' : ''}`}><span className="nav-icon">🚚</span><span>{t.delivery}</span></Link>
              <Link to="/kontaktlar" className={`nav-link-item ${isActive('/kontaktlar') ? 'active' : ''}`}><span className="nav-icon">📞</span><span>{t.contacts}</span></Link>
              <Link to="/biz-haqimizda" className={`nav-link-item ${isActive('/biz-haqimizda') ? 'active' : ''}`}><span className="nav-icon">ℹ️</span><span>{t.about}</span></Link>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR MENU */}
      <div className={`sidebar-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
      <div className={`sidebar-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo" onClick={closeMenu}><div className="logo-icon"></div><span>Skilmax</span></Link>
          <button className="close-btn" onClick={closeMenu}><span></span><span></span></button>
        </div>

        <div className="sidebar-content">
          <div className="user-info" onClick={() => { if (!isLoggedIn) setShowAuthModal(true); closeMenu(); }}>
            <div className="avatar">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              </svg>
            </div>
            <div className="user-text">
              {isLoggedIn ? <><h4>{userData?.name || userData?.email}</h4><p>{userData?.email}</p></> : <><h4>{t.login}</h4><p>{t.loginTitle}</p></>}
            </div>
          </div>

          <nav className="sidebar-nav">
            <Link to="/" className="nav-link" onClick={closeMenu}><span className="nav-icon">🏠</span><span className="nav-text">{t.home}</span></Link>
            <div className="nav-dropdown">
              <div className={`nav-link dropdown-trigger ${openCategory === 'products' ? 'active' : ''}`} onClick={toggleMobileCategory}>
                <span className="nav-icon">📦</span><span className="nav-text">{t.products}</span><span className="dropdown-arrow">›</span>
              </div>
              <div className={`dropdown-items ${openCategory === 'products' ? 'show' : ''}`}>
                {categories.map(cat => (<Link key={cat.id} to="/magazin" className="dropdown-item" onClick={closeMenu}><span className="item-icon">{cat.icon}</span><span>{cat.name}</span></Link>))}
              </div>
            </div>
            <Link to="/oplata" className="nav-link" onClick={closeMenu}><span className="nav-icon">💳</span><span className="nav-text">{t.payment}</span></Link>
            <Link to="/yetkazibberish" className="nav-link" onClick={closeMenu}><span className="nav-icon">🚚</span><span className="nav-text">{t.delivery}</span></Link>
            <Link to="/kontaktlar" className="nav-link" onClick={closeMenu}><span className="nav-icon">📞</span><span className="nav-text">{t.contacts}</span></Link>
            <Link to="/biz-haqimizda" className="nav-link" onClick={closeMenu}><span className="nav-icon">ℹ️</span><span className="nav-text">{t.about}</span></Link>
            <Link to="/aksiyalar" className="nav-link" onClick={closeMenu}><span className="nav-icon">🎉</span><span className="nav-text">{t.promotions}</span></Link>
          </nav>

          <div className="divider"></div>

          {/* Mobile Language Selector in Menu */}
          <div className="language-section mobile-lang-section">
            <div className="section-title">🌐 {t.language}</div>
            <div className="lang-grid">
              {languages.map(lang => (
                <button key={lang.code} onClick={() => changeLanguage(lang.code)} className={`lang-grid-btn ${language === lang.code ? 'active' : ''}`}>
                  <span>{lang.flag}</span> <span>{lang.native}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider"></div>

          <nav className="sidebar-nav secondary">
            <Link to="#" className="nav-link" onClick={(e) => e.preventDefault()}><span className="nav-icon">❤️</span><span className="nav-text">{t.wishlist}</span></Link>
            <button className="nav-link" onClick={() => { setShowCartModal(true); closeMenu(); }} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}>
              <span className="nav-icon">🛒</span>
              <span className="nav-text">{t.cart}</span>
              {cartItems.length > 0 && <span className="orders-badge">{cartItems.reduce((s,i)=>s+i.quantity,0)}</span>}
            </button>
            <Link to="#" className="nav-link" onClick={(e) => e.preventDefault()}><span className="nav-icon">⚙️</span><span className="nav-text">{t.settings}</span></Link>
          </nav>

          <div className="sidebar-footer">
            {isLoggedIn ? (
              <button className="logout-link" onClick={handleLogout}><span className="nav-icon">🚪</span><span className="nav-text">{t.logout}</span></button>
            ) : (
              <button className="logout-link" onClick={() => setShowAuthModal(true)}><span className="nav-icon">🔑</span><span className="nav-text">{t.login}</span></button>
            )}
          </div>
        </div>
      </div>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={() => { setShowAuthModal(false); setAuthError(''); }}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => { setShowAuthModal(false); setAuthError(''); }}>×</button>
            <div className="auth-modal-header">
              <div className="auth-tabs">
                <button className={`auth-tab ${authMode === 'login' ? 'active' : ''}`} onClick={() => { setAuthMode('login'); setAuthError(''); }}>{t.login}</button>
                <button className={`auth-tab ${authMode === 'register' ? 'active' : ''}`} onClick={() => { setAuthMode('register'); setAuthError(''); }}>{t.register}</button>
              </div>
              <h3>{authMode === 'login' ? t.loginTitle : t.registerTitle}</h3>
            </div>
            <div className="auth-modal-body">
              {authError && <div className="auth-error">{authError}</div>}
              {authMode === 'register' && (
                <div className="auth-input-group"><input type="text" placeholder={t.name} value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} /></div>
              )}
              <div className="auth-input-group"><input type="email" placeholder={t.email} value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} /></div>
              <div className="auth-input-group"><input type="password" placeholder={t.password} value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} /></div>
              <button className="auth-submit-btn" onClick={handleAuth}>{authMode === 'login' ? t.login : t.register}</button>
              <p className="auth-switch">
                {authMode === 'login' ? t.noAccount : t.hasAccount}
                <button onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError(''); setAuthForm({ name: '', email: '', password: '' }); }}>
                  {authMode === 'login' ? t.registerNow : t.loginNow}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CART MODAL - Savat oynasi (Zakaz berish) */}
      {showCartModal && (
        <div className="auth-modal-overlay" onClick={() => setShowCartModal(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => setShowCartModal(false)}>×</button>
            <div className="cart-modal-header">
              <h3>🛒 {t.myCart}</h3>
              <div className="cart-total-badge">{cartItems.reduce((s,i)=>s+i.quantity,0)} ta mahsulot</div>
            </div>
            <div className="cart-modal-body">
              {cartItems.length === 0 ? (
                <div className="no-cart-modal">
                  <div className="no-cart-icon">🛒</div>
                  <p>{t.emptyCart}</p>
                  <Link to="/magazin" className="shop-now-btn" onClick={() => setShowCartModal(false)}>{t.shop} →</Link>
                </div>
              ) : (
                <>
                  <div className="cart-items-list">
                    {cartItems.map(item => (
                      <div key={`${item.id}-${item.color}`} className="cart-item-card">
                        <div className="cart-item-image">
                          <img src={item.image} alt={item.name} onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '🏍️'; }} />
                        </div>
                        <div className="cart-item-details">
                          <div className="cart-item-name">{item.name}</div>
                          <div className="cart-item-color">
                            <span className="color-dot" style={{ background: item.colorHex || '#888' }}></span>
                            <span>{item.color}</span>
                          </div>
                          <div className="cart-item-price">{item.price.toLocaleString()} EUR × {item.quantity}</div>
                        </div>
                        <div className="cart-item-actions">
                          <div className="cart-item-qty">
                            <button onClick={() => updateQuantity(item.id, item.color, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.color, item.quantity + 1)}>+</button>
                          </div>
                          <button className="cart-item-remove" onClick={() => removeFromCart(item.id, item.color)}>🗑️</button>
                        </div>
                        <div className="cart-item-total">{ (item.price * item.quantity).toLocaleString() } EUR</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-summary">
                    <div className="cart-total-row">
                      <span>{t.total}:</span>
                      <span className="cart-total-price">{getTotalPrice().toLocaleString()} EUR</span>
                    </div>
                    
                    <div className="cart-order-form">
                      <h4>{t.checkout}</h4>
                      <input 
                        type="text" 
                        placeholder={t.name} 
                        value={orderForm.name}
                        onChange={e => setOrderForm({...orderForm, name: e.target.value})}
                      />
                      <input 
                        type="tel" 
                        placeholder={t.phone} 
                        value={orderForm.phone}
                        onChange={e => setOrderForm({...orderForm, phone: e.target.value})}
                      />
                      <input 
                        type="email" 
                        placeholder={t.email} 
                        value={orderForm.email}
                        onChange={e => setOrderForm({...orderForm, email: e.target.value})}
                      />
                      <button 
                        className="checkout-btn" 
                        onClick={handlePlaceOrder}
                        disabled={orderLoading}
                      >
                        {orderLoading ? "⏳" : `✅ ${t.checkout}`}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS MODAL */}
      {showOrderSuccess && (
        <div className="order-success-overlay" onClick={() => setShowOrderSuccess(false)}>
          <div className="order-success-modal">
            <div className="success-icon">✅</div>
            <h3>{t.orderPlaced}</h3>
            <p>{t.orderSuccess}</p>
            <button onClick={() => setShowOrderSuccess(false)}>{t.close}</button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="main-content">
       
        
        {/* Buyurtmalar tarixi - Profil o'rniga */}
        {isLoggedIn && orders.length > 0 && (
          <div className="orders-history-section">
            <h2 className="orders-history-title">📋 {t.orders}</h2>
            <div className="orders-history-list">
              {orders.slice(0, 5).map(order => {
                const statusInfo = getStatusInfo(order.status)
                return (
                  <div key={order.id} className="order-history-card">
                    <div className="order-history-date">
                      {new Date(order.date).toLocaleDateString()} {new Date(order.date).toLocaleTimeString()}
                    </div>
                    <div className="order-history-product">
                      <span className="order-history-name">{order.productName}</span>
                      <span className="order-history-qty">x{order.quantity}</span>
                      <span className="order-history-price">{order.total.toLocaleString()} EUR</span>
                    </div>
                    <div className="order-history-status" style={{ color: statusInfo.color }}>
                      {statusInfo.text}
                    </div>
                  </div>
                )
              })}
              {orders.length > 5 && (
                <button className="view-all-orders" onClick={() => setShowOrdersList(true)}>
                  {t.totalOrders}: {orders.length} → Barchasini ko'rish
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      <style>{`
        .desktop-only { display: flex; }
        @media (max-width: 768px) { .desktop-only { display: none; } }
        
        .lang-selector-wrapper { position: relative; }
        .lang-selector-btn { background: rgba(255,255,255,0.1); border: none; border-radius: 30px; padding: 5px 12px; color: white; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 12px; }
        .lang-dropdown { position: absolute; top: 45px; right: 0; background: #1a1a2e; border-radius: 16px; padding: 8px; min-width: 180px; z-index: 1000; box-shadow: 0 10px 30px rgba(0,0,0,0.5); border: 1px solid rgba(255,68,68,0.2); }
        .lang-dropdown-item { display: flex; align-items: center; gap: 10px; padding: 8px 12px; width: 100%; background: none; border: none; color: white; cursor: pointer; border-radius: 8px; text-align: left; }
        .lang-dropdown-item:hover { background: rgba(255,68,68,0.2); }
        .lang-dropdown-item.active { background: rgba(255,68,68,0.4); }
        
        .lang-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 10px; }
        .lang-grid-btn { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; cursor: pointer; }
        .lang-grid-btn.active { background: linear-gradient(90deg, #ff4444, #cc0000); border-color: transparent; }
        
        .orders-badge { background: #ff4444; color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 10px; display: inline-flex; align-items: center; justify-content: center; margin-left: auto; }
        
        /* Auth Modal */
        .auth-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); backdrop-filter: blur(12px); z-index: 2000; display: flex; align-items: center; justify-content: center; }
        .auth-modal { background: linear-gradient(145deg, #1a1a2e, #0f0f1a); border-radius: 24px; width: 420px; max-width: 90%; padding: 30px; border: 1px solid rgba(255,68,68,0.3); animation: slideUp 0.3s ease; position: relative; }
        .auth-modal-close { position: absolute; top: 15px; right: 20px; background: none; border: none; color: white; font-size: 28px; cursor: pointer; }
        .auth-tabs { display: flex; gap: 10px; margin-bottom: 20px; }
        .auth-tab { flex: 1; padding: 10px; background: rgba(255,255,255,0.05); border: none; border-radius: 10px; color: white; cursor: pointer; }
        .auth-tab.active { background: linear-gradient(90deg, #ff4444, #cc0000); }
        .auth-input-group input { width: 100%; padding: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white; margin-bottom: 15px; font-size: 14px; }
        .auth-submit-btn { width: 100%; padding: 14px; background: linear-gradient(90deg, #ff4444, #cc0000); border: none; border-radius: 12px; color: white; font-weight: bold; cursor: pointer; font-size: 16px; }
        .auth-error { background: rgba(255,68,68,0.2); border: 1px solid #ff4444; border-radius: 10px; padding: 10px; margin-bottom: 15px; color: #ff8888; font-size: 13px; text-align: center; }
        .auth-switch { text-align: center; margin-top: 20px; color: #888; }
        .auth-switch button { background: none; border: none; color: #ff4444; cursor: pointer; }
        
        /* Cart Modal */
        .cart-modal { background: linear-gradient(145deg, #1a1a2e, #0f0f1a); border-radius: 24px; width: 700px; max-width: 95%; max-height: 85vh; display: flex; flex-direction: column; border: 1px solid rgba(255,68,68,0.3); animation: slideUp 0.3s ease; position: relative; }
        .cart-modal-header { padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; }
        .cart-modal-header h3 { color: white; font-size: 20px; }
        .cart-total-badge { background: rgba(255,68,68,0.2); padding: 6px 12px; border-radius: 20px; color: #ff4444; font-size: 13px; }
        .cart-modal-body { flex: 1; overflow-y: auto; padding: 20px; }
        .cart-modal-footer { padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.1); text-align: center; }
        
        .no-cart-modal { text-align: center; padding: 40px 20px; }
        .no-cart-icon { font-size: 64px; margin-bottom: 16px; }
        .no-cart-modal p { color: #888; margin-bottom: 20px; }
        
        .cart-items-list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; max-height: 350px; overflow-y: auto; }
        .cart-item-card { display: flex; align-items: center; gap: 16px; background: rgba(255,255,255,0.05); border-radius: 16px; padding: 12px; flex-wrap: wrap; }
        .cart-item-image { width: 60px; height: 60px; background: rgba(255,255,255,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 32px; overflow: hidden; }
        .cart-item-image img { width: 100%; height: 100%; object-fit: cover; }
        .cart-item-details { flex: 2; min-width: 150px; }
        .cart-item-name { color: white; font-weight: 600; font-size: 14px; margin-bottom: 4px; }
        .cart-item-color { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #888; }
        .color-dot { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
        .cart-item-price { font-size: 12px; color: #aaa; margin-top: 4px; }
        .cart-item-actions { display: flex; align-items: center; gap: 12px; }
        .cart-item-qty { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.1); border-radius: 30px; padding: 4px 10px; }
        .cart-item-qty button { background: none; border: none; color: #ff4444; font-size: 18px; cursor: pointer; width: 24px; text-align: center; }
        .cart-item-qty span { color: white; min-width: 20px; text-align: center; }
        .cart-item-remove { background: none; border: none; font-size: 18px; cursor: pointer; opacity: 0.6; }
        .cart-item-remove:hover { opacity: 1; }
        .cart-item-total { font-weight: 700; color: #ff4444; min-width: 80px; text-align: right; }
        
        .cart-summary { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; margin-top: 10px; }
        .cart-total-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; font-size: 18px; font-weight: 700; color: white; }
        .cart-total-price { color: #ff4444; font-size: 24px; }
        
        .cart-order-form h4 { color: white; margin-bottom: 12px; font-size: 16px; }
        .cart-order-form input { width: 100%; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white; margin-bottom: 12px; font-size: 14px; }
        .checkout-btn { width: 100%; padding: 14px; background: linear-gradient(90deg, #ff4444, #cc0000); border: none; border-radius: 12px; color: white; font-weight: bold; cursor: pointer; font-size: 16px; margin-top: 10px; }
        .checkout-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        
        /* Order Success Modal */
        .order-success-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); z-index: 2100; display: flex; align-items: center; justify-content: center; }
        .order-success-modal { background: linear-gradient(145deg, #1a1a2e, #0f0f1a); border-radius: 24px; padding: 40px; text-align: center; border: 1px solid rgba(68,255,68,0.3); animation: slideUp 0.3s ease; }
        .success-icon { font-size: 64px; margin-bottom: 16px; }
        .order-success-modal h3 { color: #44ff88; margin-bottom: 12px; }
        .order-success-modal p { color: #aaa; margin-bottom: 24px; }
        .order-success-modal button { background: linear-gradient(90deg, #ff4444, #cc0000); border: none; border-radius: 12px; padding: 10px 30px; color: white; cursor: pointer; }
        
        /* Orders History Section on Home Page */
        .orders-history-section { margin-top: 60px; padding: 20px; background: rgba(0,0,0,0.3); border-radius: 24px; margin: 40px 20px; }
        .orders-history-title { color: white; font-size: 24px; margin-bottom: 20px; text-align: center; }
        .orders-history-list { display: flex; flex-direction: column; gap: 12px; max-width: 600px; margin: 0 auto; }
        .order-history-card { background: rgba(255,255,255,0.05); border-radius: 16px; padding: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
        .order-history-date { color: #888; font-size: 12px; }
        .order-history-product { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .order-history-name { color: white; font-weight: 500; }
        .order-history-qty { color: #888; font-size: 12px; }
        .order-history-price { color: #ff4444; font-weight: 600; }
        .order-history-status { font-size: 12px; font-weight: 600; }
        .view-all-orders { background: rgba(255,68,68,0.2); border: 1px solid rgba(255,68,68,0.3); border-radius: 30px; padding: 10px 20px; color: #ff4444; cursor: pointer; margin-top: 16px; width: 100%; text-align: center; }
        
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeOut { 0% { opacity: 1; } 70% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }
      `}</style>
    </div>
  )
}

export default Home3