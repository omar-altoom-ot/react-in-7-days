import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { store } from './store'

const files = import.meta.glob('./content/locales/*.json', { eager: true, import: 'default' })
const resources = Object.fromEntries(Object.entries(files).map(([path, data]) => [
  path.split('/').at(-1).replace('.json', ''), { translation: data },
]))
export const languages = Object.entries(resources).map(([id, { translation }]) => ({ id, ...translation.meta }))
const initialLanguage = store.getState().preferences.language
i18n.use(initReactI18next).init({
  resources,
  lng: resources[initialLanguage] ? initialLanguage : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})
export default i18n
