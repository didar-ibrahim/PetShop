import { useLanguageStore } from '../store/useLanguageStore';
import { translations } from './i18n';

export function useTranslation() {
  const language = useLanguageStore((state) => state.language);
  const t = translations[language];
  return { t, language };
}
