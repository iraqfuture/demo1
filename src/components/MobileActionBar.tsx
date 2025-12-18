import { Phone, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const MobileActionBar = () => {
  const { isRTL } = useLanguage();
  const whatsappNumber = '+9647707774455';

  return (
    <div className="mobile-action-bar lg:hidden">
      <a
        href="tel:+9647707774455"
        className={`flex flex-col items-center gap-1 flex-1 py-2 px-3 rounded-lg bg-primary text-primary-foreground transition-colors`}
      >
        <Phone className="w-5 h-5" />
        <span className="text-xs font-medium">{isRTL ? 'اتصل' : 'Call'}</span>
      </a>
      
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 flex-1 py-2 px-3 rounded-lg bg-[#25D366] text-white transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs font-medium">{isRTL ? 'واتساب' : 'WhatsApp'}</span>
      </a>
      
      <a
        href="#menu"
        className="flex flex-col items-center gap-1 flex-1 py-2 px-3 rounded-lg bg-gold text-espresso transition-colors"
      >
        <UtensilsCrossed className="w-5 h-5" />
        <span className="text-xs font-medium">{isRTL ? 'القائمة' : 'Menu'}</span>
      </a>
    </div>
  );
};

export default MobileActionBar;
