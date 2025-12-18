import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Utensils, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import restaurantInterior from '@/assets/restaurant-interior.jpg';

const About = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { icon: Utensils, label: t('about.feature1') },
    { icon: Award, label: t('about.feature2') },
    { icon: Heart, label: t('about.feature3') },
  ];

  return (
    <section id="about" className="section-padding bg-luxury-gradient" ref={ref}>
      <div className="container mx-auto">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isRTL ? 'lg:grid-flow-dense' : ''}`}>
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={`relative ${isRTL ? 'lg:col-start-2' : ''}`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-10 blur-2xl rounded-3xl" />
              <img
                src={restaurantInterior}
                alt="Restaurant Interior"
                className="relative rounded-2xl shadow-luxury w-full h-[400px] md:h-[500px] object-cover"
              />
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold/30 rounded-2xl -z-10" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`${isRTL ? 'lg:col-start-1 text-right' : ''}`}
          >
            <span className="inline-block text-sm tracking-widest text-gold uppercase mb-4">
              {t('about.title')}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 font-arabic leading-tight">
              {t('about.subtitle')}
            </h2>
            
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className={`flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 shadow-soft ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
