import * as React from 'react'
import { View, useColorScheme } from 'react-native'
import { COLORS } from '../src/constants/theme'

export interface ThemeProviderProps {
  children: React.ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const colorScheme = useColorScheme()
  
  return (
    <View style={{flex: 1, backgroundColor: colorScheme === 'dark' ? COLORS.dark.background : COLORS.background}}>
      {children}
    </View>
  )
}

