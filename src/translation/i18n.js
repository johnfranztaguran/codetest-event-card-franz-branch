import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Assuming we all gather the text strings on the app and put it all here with translation key and value
const resources = {
  en: {
    translation: {
      All: 'All',
      Market: 'Market',
      Sports: 'Sports',
      Arts: 'Arts',
      Music: 'Market',
      Moments: 'Moments',
      ChangeLanguage : 'Change Language',
      Favorites : 'Favorites',
    },
  },
  jp: {
    translation: {
      All: '全て',
      Market: '市場',
      Sports: 'スポーツ',
      Arts: '芸術',
      Music: '音楽',
      Moments: '瞬間',
      ChangeLanguage: '言語を変更する',
      Favorites : 'お気に入り',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Default language
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    debug: true,
  });

export default i18n;
