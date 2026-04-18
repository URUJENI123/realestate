import * as React from 'react'
import { View, useColorScheme as useSystemColorScheme } from 'react-native'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: string
  enableSystem?: boolean
}

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  enableSystem = true,
}: ThemeProviderProps) {
  const systemTheme = useSystemColorScheme()
  
  return (
    <NextThemesProvider 
      attribute="class" 
      defaultTheme={defaultTheme} 
      enableSystem={enableSystem}
      themes={['light', 'dark']}
      value={{
        light: 'light',
        dark: 'dark',
      }}
    >
      <View style={{flex: 1}} className="dark:bg-background">
        {children}
      </View>
    </NextThemesProvider>
  )
}

