import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Contact = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.address'),
      value: isRTL ? 'بغداد، العراق' : 'Baghdad, Iraq',
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      value: t('contact.hoursValue'),
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: '+964 770 777 4455',
      link: 'tel:+9647707774455',
    },
  ];

  const whatsappNumber = '+9647707774455';

  return (
    <section id="contact" className="section-padding bg-card" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm tracking-widest text-gold uppercase mb-4">
            {t('contact.title')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 font-arabic">
            {isRTL ? 'نحن هنا لخدمتك' : 'We Are Here For You'}
          </h2>
          <div className="luxury-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`flex items-start gap-4 p-5 bg-secondary/50 rounded-xl ${isRTL ? 'flex-row-reverse text-right' : ''}`}
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                  {info.link ? (
                    <a href={info.link} className="text-muted-foreground hover:text-gold transition-colors">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* WhatsApp Button */}
            <motion.a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className={`flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#20BD5A] transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <MessageCircle className="w-5 h-5" />
              {t('contact.whatsapp')}
            </motion.a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="h-[400px] rounded-2xl overflow-hidden shadow-luxury"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3334.5!2d44.3661!3d33.3128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15578174fa31a981%3A0x63182270dafd4dd6!2z2YXYt9i52YUg2KjYp9mE2YPZiNmG2Yo!5e0!3m2!1sar!2siq!4v1702000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
