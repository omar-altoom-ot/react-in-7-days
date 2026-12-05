import { useLayoutEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { languages } from './i18n'
import { toggleTheme } from './store'
import { ThemeContext } from './theme-context'

export function ThemeProvider({ children }) {
  const dispatch = useDispatch()
  const { theme, language } = useSelector((state) => state.preferences)
  const { i18n } = useTranslation()

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useLayoutEffect(() => {
    const active = languages.find(({ id }) => id === language) ?? languages[0]
    document.documentElement.lang = active.id
    document.documentElement.dir = active.dir
    i18n.changeLanguage(active.id)
  }, [i18n, language])

  return (
    <ThemeContext.Provider value={{ theme, toggle: () => dispatch(toggleTheme()) }}>
      {children}
    </ThemeContext.Provider>
  )
}

