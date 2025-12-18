import { motion } from 'framer-motion';
import { Instagram, Facebook, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t, isRTL } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-gradient py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-3xl font-bold text-cream font-arabic">
              <span className="text-gradient-gold">بالكـوني</span>
            </h2>
            <span className="text-sm text-cream/50 tracking-wider font-display">
              BALCONY RESTAURANT
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-cream/60 mb-6 font-display italic"
          >
            {t('footer.tagline')}
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-gold/20 hover:text-gold transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-gold/20 hover:text-gold transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="tel:+9647801234567"
              className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-gold/20 hover:text-gold transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent mb-6" />

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-cream/40 text-sm"
          >
            © {currentYear} {isRTL ? 'مطعم بالكوني' : 'Balcony Restaurant'}. {t('footer.rights')}.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
