import * as React from 'react'
import { View, useColorScheme } from 'react-native'
import { COLORS } from '@/src/constants/theme'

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
  const systemTheme = useColorScheme()
  const theme = enableSystem ? systemTheme : defaultTheme
  
  return (
    <View style={{flex: 1, backgroundColor: theme === 'dark' ? COLORS.dark.background : COLORS.background}}>
      {children}
    </View>
  )
}

