import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

type Category = 'starters' | 'pasta' | 'pizza' | 'mains' | 'drinks';

interface MenuItem {
  nameKey: string;
  descKey: string;
  price: string;
}

const menuData: Record<Category, MenuItem[]> = {
  starters: [
    { nameKey: 'menu.bruschetta', descKey: 'menu.bruschetta.desc', price: '12,000' },
    { nameKey: 'menu.carpaccio', descKey: 'menu.carpaccio.desc', price: '18,000' },
    { nameKey: 'menu.calamari', descKey: 'menu.calamari.desc', price: '15,000' },
  ],
  pasta: [
    { nameKey: 'menu.carbonara', descKey: 'menu.carbonara.desc', price: '22,000' },
    { nameKey: 'menu.lasagna', descKey: 'menu.lasagna.desc', price: '25,000' },
    { nameKey: 'menu.alfredo', descKey: 'menu.alfredo.desc', price: '20,000' },
  ],
  pizza: [
    { nameKey: 'menu.margherita', descKey: 'menu.margherita.desc', price: '18,000' },
    { nameKey: 'menu.pepperoni', descKey: 'menu.pepperoni.desc', price: '22,000' },
    { nameKey: 'menu.quattro', descKey: 'menu.quattro.desc', price: '25,000' },
  ],
  mains: [
    { nameKey: 'menu.ossobuco', descKey: 'menu.ossobuco.desc', price: '45,000' },
    { nameKey: 'menu.risotto', descKey: 'menu.risotto.desc', price: '28,000' },
    { nameKey: 'menu.salmon', descKey: 'menu.salmon.desc', price: '35,000' },
  ],
  drinks: [
    { nameKey: 'menu.espresso', descKey: 'menu.espresso.desc', price: '5,000' },
    { nameKey: 'menu.limoncello', descKey: 'menu.limoncello.desc', price: '8,000' },
    { nameKey: 'menu.tiramisu', descKey: 'menu.tiramisu.desc', price: '12,000' },
  ],
};

const Menu = () => {
  const { t, isRTL, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('starters');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories: { key: Category; label: string }[] = [
    { key: 'starters', label: t('menu.starters') },
    { key: 'pasta', label: t('menu.pasta') },
    { key: 'pizza', label: t('menu.pizza') },
    { key: 'mains', label: t('menu.mains') },
    { key: 'drinks', label: t('menu.drinks') },
  ];

  return (
    <section id="menu" className="section-padding bg-card" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm tracking-widest text-gold uppercase mb-4">
            {t('menu.title')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 font-arabic">
            {t('menu.subtitle')}
          </h2>
          <div className="luxury-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'bg-secondary text-secondary-foreground hover:bg-muted'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {menuData[activeCategory].map((item, index) => (
              <motion.div
                key={item.nameKey}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="menu-card group"
              >
                <div className={`flex items-start justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={isRTL ? 'text-right' : ''}>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">
                      {t(item.nameKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(item.descKey)}
                    </p>
                  </div>
                  <div className={`shrink-0 ${isRTL ? 'text-left' : 'text-right'}`}>
                    <span className="text-lg font-bold text-gold">
                      {item.price}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {language === 'ar' ? 'د.ع' : 'IQD'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Menu;
