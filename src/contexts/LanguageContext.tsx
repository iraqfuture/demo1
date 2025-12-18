import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.menu': 'القائمة',
    'nav.gallery': 'المعرض',
    'nav.reservation': 'الحجز',
    'nav.contact': 'تواصل معنا',
    
    // Hero
    'hero.tagline': 'تجربة إيطالية فاخرة في قلب بغداد',
    'hero.description': 'استمتع بأشهى المأكولات الإيطالية الأصيلة في أجواء راقية ومميزة',
    'hero.viewMenu': 'استعرض القائمة',
    'hero.bookTable': 'احجز طاولتك',
    
    // About
    'about.title': 'قصتنا',
    'about.subtitle': 'شغف بالطهي الإيطالي الأصيل',
    'about.p1': 'في قلب بغداد، نقدم لكم تجربة طعام إيطالية لا مثيل لها. يجمع مطعم بالكوني بين الوصفات الإيطالية التقليدية والمكونات الطازجة عالية الجودة.',
    'about.p2': 'شرفتنا الأنيقة تطل على أجمل المناظر، مما يجعل كل وجبة تجربة استثنائية تجمع بين المذاق الرفيع والأجواء الساحرة.',
    'about.feature1': 'مكونات طازجة يومياً',
    'about.feature2': 'تجربة إيطالية أصيلة',
    'about.feature3': 'أجواء راقية ومميزة',
    
    // Menu
    'menu.title': 'قائمة الطعام',
    'menu.subtitle': 'اكتشف نكهات إيطاليا الأصيلة',
    'menu.starters': 'المقبلات',
    'menu.pasta': 'الباستا',
    'menu.pizza': 'البيتزا',
    'menu.mains': 'الأطباق الرئيسية',
    'menu.drinks': 'المشروبات',
    
    // Menu Items
    'menu.bruschetta': 'بروشيتا كلاسيكية',
    'menu.bruschetta.desc': 'خبز مقرمش مع طماطم طازجة وريحان وزيت زيتون',
    'menu.carpaccio': 'كارباتشو لحم',
    'menu.carpaccio.desc': 'شرائح لحم رقيقة مع جرجير وبارميزان',
    'menu.calamari': 'كالاماري مقلي',
    'menu.calamari.desc': 'حلقات كالاماري مقرمشة مع صلصة الأيولي',
    
    'menu.carbonara': 'باستا كاربونارا',
    'menu.carbonara.desc': 'سباغيتي مع صلصة كريمية وبيكون وبيض',
    'menu.lasagna': 'لازانيا تقليدية',
    'menu.lasagna.desc': 'طبقات من الباستا مع اللحم والبشاميل والجبن',
    'menu.alfredo': 'فيتوتشيني ألفريدو',
    'menu.alfredo.desc': 'باستا عريضة مع صلصة كريمة غنية',
    
    'menu.margherita': 'بيتزا مارغريتا',
    'menu.margherita.desc': 'صلصة طماطم طازجة وموزاريلا وريحان',
    'menu.pepperoni': 'بيتزا بيبروني',
    'menu.pepperoni.desc': 'شرائح بيبروني مع جبنة موزاريلا',
    'menu.quattro': 'بيتزا كواترو فورماجي',
    'menu.quattro.desc': 'أربعة أنواع من الجبن الفاخر',
    
    'menu.ossobuco': 'أوسوبوكو ميلانو',
    'menu.ossobuco.desc': 'ساق عجل مطهو ببطء مع خضار موسمية',
    'menu.risotto': 'ريزوتو بالفطر',
    'menu.risotto.desc': 'أرز إيطالي كريمي مع فطر بورتشيني',
    'menu.salmon': 'سالمون مشوي',
    'menu.salmon.desc': 'فيليه سالمون مع صلصة الليمون والكبر',
    
    'menu.espresso': 'إسبريسو',
    'menu.espresso.desc': 'قهوة إيطالية أصيلة',
    'menu.limoncello': 'ليمونتشيلو',
    'menu.limoncello.desc': 'مشروب الليمون الإيطالي المنعش',
    'menu.tiramisu': 'تيراميسو',
    'menu.tiramisu.desc': 'حلوى إيطالية كلاسيكية بالقهوة والماسكاربوني',
    
    // Gallery
    'gallery.title': 'معرض الصور',
    'gallery.subtitle': 'لمحات من تجربتنا الفريدة',
    
    // Reservation
    'reservation.title': 'احجز طاولتك',
    'reservation.subtitle': 'دعنا نستضيفك في أمسية لا تُنسى',
    'reservation.name': 'الاسم الكامل',
    'reservation.phone': 'رقم الهاتف',
    'reservation.date': 'التاريخ',
    'reservation.guests': 'عدد الضيوف',
    'reservation.submit': 'تأكيد الحجز',
    'reservation.whatsapp': 'أو احجز عبر واتساب',
    
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.address': 'بغداد، العراق',
    'contact.hours': 'ساعات العمل',
    'contact.hoursValue': 'يومياً من ١٢ ظهراً حتى ١٢ منتصف الليل',
    'contact.phone': 'اتصل بنا',
    'contact.whatsapp': 'واتساب',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.tagline': 'تجربة إيطالية فاخرة',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.reservation': 'Reservation',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.tagline': 'A Luxury Italian Experience in the Heart of Baghdad',
    'hero.description': 'Indulge in authentic Italian cuisine in an elegant and distinctive atmosphere',
    'hero.viewMenu': 'View Menu',
    'hero.bookTable': 'Book a Table',
    
    // About
    'about.title': 'Our Story',
    'about.subtitle': 'A Passion for Authentic Italian Cuisine',
    'about.p1': 'In the heart of Baghdad, we offer an unparalleled Italian dining experience. Balcony Restaurant combines traditional Italian recipes with fresh, high-quality ingredients.',
    'about.p2': 'Our elegant balcony overlooks the most beautiful views, making every meal an exceptional experience that combines refined taste with enchanting ambiance.',
    'about.feature1': 'Fresh ingredients daily',
    'about.feature2': 'Authentic Italian experience',
    'about.feature3': 'Elegant & distinctive atmosphere',
    
    // Menu
    'menu.title': 'Our Menu',
    'menu.subtitle': 'Discover the authentic flavors of Italy',
    'menu.starters': 'Starters',
    'menu.pasta': 'Pasta',
    'menu.pizza': 'Pizza',
    'menu.mains': 'Main Courses',
    'menu.drinks': 'Drinks',
    
    // Menu Items
    'menu.bruschetta': 'Classic Bruschetta',
    'menu.bruschetta.desc': 'Crispy bread with fresh tomatoes, basil & olive oil',
    'menu.carpaccio': 'Beef Carpaccio',
    'menu.carpaccio.desc': 'Thin beef slices with arugula and parmesan',
    'menu.calamari': 'Fried Calamari',
    'menu.calamari.desc': 'Crispy calamari rings with aioli sauce',
    
    'menu.carbonara': 'Pasta Carbonara',
    'menu.carbonara.desc': 'Spaghetti with creamy sauce, bacon & egg',
    'menu.lasagna': 'Traditional Lasagna',
    'menu.lasagna.desc': 'Pasta layers with meat, bechamel & cheese',
    'menu.alfredo': 'Fettuccine Alfredo',
    'menu.alfredo.desc': 'Wide pasta with rich cream sauce',
    
    'menu.margherita': 'Pizza Margherita',
    'menu.margherita.desc': 'Fresh tomato sauce, mozzarella & basil',
    'menu.pepperoni': 'Pepperoni Pizza',
    'menu.pepperoni.desc': 'Pepperoni slices with mozzarella cheese',
    'menu.quattro': 'Quattro Formaggi',
    'menu.quattro.desc': 'Four premium cheese varieties',
    
    'menu.ossobuco': 'Ossobuco Milano',
    'menu.ossobuco.desc': 'Slow-cooked veal shank with seasonal vegetables',
    'menu.risotto': 'Mushroom Risotto',
    'menu.risotto.desc': 'Creamy Italian rice with porcini mushrooms',
    'menu.salmon': 'Grilled Salmon',
    'menu.salmon.desc': 'Salmon fillet with lemon caper sauce',
    
    'menu.espresso': 'Espresso',
    'menu.espresso.desc': 'Authentic Italian coffee',
    'menu.limoncello': 'Limoncello',
    'menu.limoncello.desc': 'Refreshing Italian lemon drink',
    'menu.tiramisu': 'Tiramisu',
    'menu.tiramisu.desc': 'Classic Italian coffee & mascarpone dessert',
    
    // Gallery
    'gallery.title': 'Gallery',
    'gallery.subtitle': 'Glimpses of our unique experience',
    
    // Reservation
    'reservation.title': 'Book Your Table',
    'reservation.subtitle': 'Let us host you for an unforgettable evening',
    'reservation.name': 'Full Name',
    'reservation.phone': 'Phone Number',
    'reservation.date': 'Date',
    'reservation.guests': 'Number of Guests',
    'reservation.submit': 'Confirm Reservation',
    'reservation.whatsapp': 'Or book via WhatsApp',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.address': 'Baghdad, Iraq',
    'contact.hours': 'Opening Hours',
    'contact.hoursValue': 'Daily 12 PM - 12 AM',
    'contact.phone': 'Call Us',
    'contact.whatsapp': 'WhatsApp',
    
    // Footer
    'footer.rights': 'All Rights Reserved',
    'footer.tagline': 'A Luxury Italian Experience',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
