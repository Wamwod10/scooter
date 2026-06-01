// HeroSwiper.jsx - 8 ta tilli versiya
import React, { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules'
import './Sd6.css'
import 'swiper/css/autoplay'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

const HeroSwiper = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [language, setLanguage] = useState('uz')

  // Til tarjimalari
  const translations = {
    uz: {
      badge: "YANGI 2024",
      premiumMotorcycles: "Premium Mototsikllar",
      electricScooters: "Elektro Skuterlar",
      subtitle1: "Eng sifatli sport mototsikllari",
      subtitle2: "Zamonaviy elektro skuterlar",
      priceLabel: "Boshlanish narxi",
      feature1: "0-100 km/h: 3.2s",
      feature2: "Maksimal tezlik: 280 km/h",
      feature3: "Dvigatel: 1000cc",
      feature4: "Bir zaryad: 80 km",
      feature5: "Maksimal tezlik: 45 km/h",
      feature6: "Batareya: 48V 20Ah",
      sideInfo1: "Premium",
      sideInfo2: "Qo'llab-quvvatlash",
      scrollText: "O‘rganish uchun pastga aylantiring"
    },
    ru: {
      badge: "НОВИНКА 2024",
      premiumMotorcycles: "Премиум Мотоциклы",
      electricScooters: "Электро Скутеры",
      subtitle1: "Качественные спортивные мотоциклы",
      subtitle2: "Современные электроскутеры",
      priceLabel: "Цена от",
      feature1: "0-100 км/ч: 3.2с",
      feature2: "Макс. скорость: 280 км/ч",
      feature3: "Двигатель: 1000cc",
      feature4: "Один заряд: 80 км",
      feature5: "Макс. скорость: 45 км/ч",
      feature6: "Батарея: 48V 20Ah",
      sideInfo1: "Премиум",
      sideInfo2: "Поддержка",
      scrollText: "Листайте вниз"
    },
    en: {
      badge: "NEW 2024",
      premiumMotorcycles: "Premium Motorcycles",
      electricScooters: "Electric Scooters",
      subtitle1: "Highest quality sport motorcycles",
      subtitle2: "Modern electric scooters",
      priceLabel: "Starting from",
      feature1: "0-60 mph: 3.2s",
      feature2: "Max speed: 280 km/h",
      feature3: "Engine: 1000cc",
      feature4: "One charge: 80 km",
      feature5: "Max speed: 45 km/h",
      feature6: "Battery: 48V 20Ah",
      sideInfo1: "Premium",
      sideInfo2: "Support",
      scrollText: "Scroll to explore"
    },
    zh: {
      badge: "2024 新品",
      premiumMotorcycles: "高级摩托车",
      electricScooters: "电动滑板车",
      subtitle1: "优质运动摩托车",
      subtitle2: "现代电动滑板车",
      priceLabel: "起售价",
      feature1: "0-100km/h: 3.2秒",
      feature2: "最高时速: 280km/h",
      feature3: "发动机: 1000cc",
      feature4: "单次充电: 80公里",
      feature5: "最高时速: 45km/h",
      feature6: "电池: 48V 20Ah",
      sideInfo1: "高级",
      sideInfo2: "支持",
      scrollText: "向下滚动探索"
    },
    kk: {
      badge: "ЖАҢА 2024",
      premiumMotorcycles: "Премиум Мотоциклдер",
      electricScooters: "Электро Скутерлер",
      subtitle1: "Сапалы спорт мотоциклдері",
      subtitle2: "Заманауи электро скутерлер",
      priceLabel: "Бастапқы бағасы",
      feature1: "0-100 км/сағ: 3.2с",
      feature2: "Макс. жылдамдық: 280 км/сағ",
      feature3: "Қозғалтқыш: 1000cc",
      feature4: "Бір заряд: 80 км",
      feature5: "Макс. жылдамдық: 45 км/сағ",
      feature6: "Аккумулятор: 48V 20Ah",
      sideInfo1: "Премиум",
      sideInfo2: "Қолдау",
      scrollText: "Төмен жылжытыңыз"
    },
    ky: {
      badge: "ЖАҢЫ 2024",
      premiumMotorcycles: "Премиум Мотоциклдер",
      electricScooters: "Электро Скутерлер",
      subtitle1: "Сапалуу спорт мотоциклдери",
      subtitle2: "Заманбап электро скутерлер",
      priceLabel: "Баштапкы баасы",
      feature1: "0-100 км/саат: 3.2с",
      feature2: "Макс. ылдамдык: 280 км/саат",
      feature3: "Кыймылдаткыч: 1000cc",
      feature4: "Бир заряд: 80 км",
      feature5: "Макс. ылдамдык: 45 км/саат",
      feature6: "Батарея: 48V 20Ah",
      sideInfo1: "Премиум",
      sideInfo2: "Колдоо",
      scrollText: "Төмөн жылдырыңыз"
    },
    tg: {
      badge: "НАВИ 2024",
      premiumMotorcycles: "Мотосиклҳои Премиум",
      electricScooters: "Скутерҳои Барқӣ",
      subtitle1: "Мотосиклҳои баландсифати варзишӣ",
      subtitle2: "Скутерҳои муосири барқӣ",
      priceLabel: "Нархи оғозӣ",
      feature1: "0-100 км/соат: 3.2с",
      feature2: "Суръати макс: 280 км/соат",
      feature3: "Мотор: 1000cc",
      feature4: "Як пуркунӣ: 80 км",
      feature5: "Суръати макс: 45 км/соат",
      feature6: "Батарея: 48V 20Ah",
      sideInfo1: "Премиум",
      sideInfo2: "Дастгирӣ",
      scrollText: "Ба зер ҳаракат кунед"
    },
    tr: {
      badge: "YENİ 2024",
      premiumMotorcycles: "Premium Motosikletler",
      electricScooters: "Elektrikli Scooterlar",
      subtitle1: "En kaliteli spor motosikletleri",
      subtitle2: "Modern elektrikli scooterlar",
      priceLabel: "Başlangıç fiyatı",
      feature1: "0-100 km/sa: 3.2s",
      feature2: "Maks. hız: 280 km/sa",
      feature3: "Motor: 1000cc",
      feature4: "Tek şarj: 80 km",
      feature5: "Maks. hız: 45 km/sa",
      feature6: "Batarya: 48V 20Ah",
      sideInfo1: "Premium",
      sideInfo2: "Destek",
      scrollText: "Keşfetmek için kaydırın"
    }
  }

  // Til slides ma'lumotlari (dinamik)
  const getSlides = (lang) => {
    const t = translations[lang] || translations.uz
    return [
      {
        id: 1,
        image: "https://images.pexels.com/photos/205912/pexels-photo-205912.jpeg",
        title: t.premiumMotorcycles,
        subtitle: t.subtitle1,
        price: "$12,999",
        features: [t.feature1, t.feature2, t.feature3],
        color: "#ff4444"
      },
      {
        id: 2,
        image: "https://thumbs.dreamstime.com/b/modern-electric-scooter-vibrant-urban-night-scene-transportation-mobility-design-stands-illuminated-city-lights-358270079.jpg",
        title: t.electricScooters,
        subtitle: t.subtitle2,
        price: "$3,499",
        features: [t.feature4, t.feature5, t.feature6],
        color: "#00bfff"
      }
    ]
  }

  const [slides, setSlides] = useState(getSlides('uz'))

  // Til o'zgarishini kuzatish
  useEffect(() => {
    // LocalStorage dan tilni olish
    const savedLang = localStorage.getItem('site-language') || 'uz'
    setLanguage(savedLang)
    setSlides(getSlides(savedLang))

    // Til o'zgarishi eventini tinglash
    const handleLanguageChange = () => {
      const newLang = localStorage.getItem('site-language') || 'uz'
      setLanguage(newLang)
      setSlides(getSlides(newLang))
    }

    window.addEventListener('languageChanged', handleLanguageChange)
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange)
    }
  }, [])

  // slides o'zgarganda activeIndex ni saqlash
  useEffect(() => {
    // Swiper ni yangilash uchun event trigger qilish
    const swiper = document.querySelector('.hero-swiper')?.swiper
    if (swiper) {
      swiper.update()
    }
  }, [slides])

  useEffect(() => {
    const interval = setInterval(() => {
      const particles = document.querySelectorAll('.hero-particle')
      particles.forEach(particle => {
        const randomX = Math.random() * 100
        const randomY = Math.random() * 100
        particle.style.left = `${randomX}%`
        particle.style.top = `${randomY}%`
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const t = translations[language] || translations.uz
  const currentSlides = slides

  return (
    <div className="hero-swiper-container">
      {/* Animated Background Lines */}
      <div className="hero-bg-lines">
        <div className="line line-1"></div>
        <div className="line line-2"></div>
        <div className="line line-3"></div>
        <div className="line line-4"></div>
        <div className="line line-5"></div>
      </div>

      {/* Floating Particles */}
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`hero-particle particle-${i}`}></div>
        ))}
      </div>

      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation={false}
        loop={true}
        speed={1200}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="hero-swiper"
      >
        {currentSlides.map((slide, index) => (
          <SwiperSlide key={`${slide.id}-${language}`}>
            <div className="hero-slide">
              <div className="hero-slide-bg" style={{ backgroundImage: `url(${slide.image})` }}>
                <div className="hero-slide-overlay"></div>
                <div className="hero-glow-effect" style={{ background: `radial-gradient(circle at 50% 50%, ${slide.color}30, transparent)` }}></div>
              </div>
              
              <div className="hero-slide-content">
                <div className="hero-badge" style={{ borderColor: slide.color, color: slide.color }}>
                  <span className="badge-dot" style={{ background: slide.color }}></span>
                  ✦ {t.badge} ✦
                </div>
                
                <h1 className="hero-title">
                  {slide.title.split(' ').map((word, i) => (
                    <span key={i} className="title-word" style={{ animationDelay: `${i * 0.15}s`, background: `linear-gradient(135deg, #ffffff, ${slide.color})`, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>{word} </span>
                  ))}
                </h1>
                
                <p className="hero-subtitle">{slide.subtitle}</p>
                
                <div className="hero-price">
                  <span className="price-label">{t.priceLabel}</span>
                  <span className="price-value" style={{ color: slide.color }}>{slide.price}</span>
                </div>
                
                <div className="hero-features">
                  {slide.features.map((feature, i) => (
                    <div key={i} className="feature-item" style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                      <svg viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="hero-interactive-line">
                  <div className="line-track"></div>
                  <div className="line-progress"></div>
                </div>
              </div>

              <div className="hero-side-info">
                <div className="side-info-item">
                  <span className="info-number">0{index + 1}</span>
                  <span className="info-text">{t.sideInfo1}</span>
                </div>
                <div className="side-info-divider"></div>
                <div className="side-info-item">
                  <span className="info-number">24/7</span>
                  <span className="info-text">{t.sideInfo2}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-navigation">
        {currentSlides.map((_, index) => (
          <button 
            key={index}
            className={`nav-dot ${activeIndex === index ? 'active' : ''}`}
            onClick={() => {
              const swiper = document.querySelector('.hero-swiper')?.swiper
              if (swiper) swiper.slideTo(index)
            }}
          >
            <span className="dot-number">0{index + 1}</span>
            <span className="dot-line"></span>
          </button>
        ))}
      </div>

      <div className="scroll-indicator">
        <span>{t.scrollText}</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </div>
  )
}

export default HeroSwiper