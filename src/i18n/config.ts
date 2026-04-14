import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        projects: 'Projects',
        blog: 'Blog',
        pricing: 'Pricing',
        team: 'Team',
        contact: 'Contact',
        login: 'Client Login',
        dashboard: 'Dashboard'
      },
      hero: {
        title: 'Md Shoaib Akhtar',
        subtitle: 'Full Stack Developer',
        description: 'Building robust, scalable, and user-centric web applications with modern technologies.',
        cta: 'View Projects',
        contact: 'Get in Touch'
      },
      projects: {
        title: 'Featured Projects',
        search: 'Search projects...',
        all: 'All',
        web: 'Web Development',
        mobile: 'Mobile Apps',
        backend: 'Backend'
      },
      contact: {
        title: 'Contact Me',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        success: 'Message sent successfully!'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        projects: 'प्रोजेक्ट्स',
        blog: 'ब्लॉग',
        pricing: 'कीमतें',
        team: 'टीम',
        contact: 'संपर्क',
        login: 'क्लाइंट लॉगिन',
        dashboard: 'डैशबोर्ड'
      },
      hero: {
        title: 'मो. शोएब अख्तर',
        subtitle: 'फुल स्टैक डेवलपर',
        description: 'आधुनिक तकनीकों के साथ मजबूत, स्केलेबल और उपयोगकर्ता-केंद्रित वेब एप्लिकेशन बनाना।',
        cta: 'प्रोजेक्ट्स देखें',
        contact: 'संपर्क करें'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
