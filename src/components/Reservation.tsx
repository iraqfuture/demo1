import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Users, Phone, User, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const Reservation = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    guests: '2',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: isRTL ? 'تم استلام الحجز!' : 'Reservation Received!',
      description: isRTL 
        ? 'سنتواصل معك قريباً لتأكيد الحجز' 
        : 'We will contact you shortly to confirm your reservation',
    });
    setFormData({ name: '', phone: '', date: '', guests: '2' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const whatsappNumber = '+9647707774455';
  const whatsappMessage = encodeURIComponent(
    isRTL 
      ? 'مرحباً، أود حجز طاولة في مطعم بالكوني' 
      : 'Hello, I would like to book a table at Balcony Restaurant'
  );

  return (
    <section id="reservation" className="section-padding bg-dark-gradient" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <span className="inline-block text-sm tracking-widest text-gold-light uppercase mb-4">
              {t('reservation.title')}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cream mb-4 font-arabic">
              {t('reservation.subtitle')}
            </h2>
            <div className="luxury-divider max-w-xs mx-auto">
              <span className="text-gold-light text-xl">✦</span>
            </div>
          </motion.div>

          {/* Reservation Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="bg-card/10 backdrop-blur-sm border border-cream/10 rounded-2xl p-6 md:p-10"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Name */}
              <div className="relative">
                <label className={`block text-cream/70 text-sm mb-2 ${isRTL ? 'text-right' : ''}`}>
                  {t('reservation.name')}
                </label>
                <div className="relative">
                  <User className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-cream/40 ${isRTL ? 'right-4' : 'left-4'}`} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-12 py-4 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold/50 transition-colors ${isRTL ? 'text-right' : ''}`}
                    placeholder={isRTL ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="relative">
                <label className={`block text-cream/70 text-sm mb-2 ${isRTL ? 'text-right' : ''}`}>
                  {t('reservation.phone')}
                </label>
                <div className="relative">
                  <Phone className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-cream/40 ${isRTL ? 'right-4' : 'left-4'}`} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={`w-full px-12 py-4 bg-cream/5 border border-cream/20 rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold/50 transition-colors ${isRTL ? 'text-right' : ''}`}
                    placeholder={isRTL ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                  />
                </div>
              </div>

              {/* Date */}
              <div className="relative">
                <label className={`block text-cream/70 text-sm mb-2 ${isRTL ? 'text-right' : ''}`}>
                  {t('reservation.date')}
                </label>
                <div className="relative">
                  <Calendar className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-cream/40 ${isRTL ? 'right-4' : 'left-4'}`} />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className={`w-full px-12 py-4 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:border-gold/50 transition-colors ${isRTL ? 'text-right' : ''}`}
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="relative">
                <label className={`block text-cream/70 text-sm mb-2 ${isRTL ? 'text-right' : ''}`}>
                  {t('reservation.guests')}
                </label>
                <div className="relative">
                  <Users className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-cream/40 ${isRTL ? 'right-4' : 'left-4'}`} />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className={`w-full px-12 py-4 bg-cream/5 border border-cream/20 rounded-lg text-cream focus:outline-none focus:border-gold/50 transition-colors appearance-none ${isRTL ? 'text-right' : ''}`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num} className="bg-espresso text-cream">
                        {num} {isRTL ? 'ضيوف' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button type="submit" className="btn-gold w-full sm:w-auto">
                {t('reservation.submit')}
              </button>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white rounded-sm font-semibold hover:bg-[#20BD5A] transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <MessageCircle className="w-5 h-5" />
                {t('reservation.whatsapp')}
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
