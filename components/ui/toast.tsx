import * as React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useToast } from './use-toast'
import { cn } from '@/lib/utils'

function Toast({ id, className, title, description, action, duration = 5000 }: {
  id: string
  className?: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  duration?: number
}) {
  const { dismiss } = useToast()

  React.useEffect(() => {
    const timer = setTimeout(() => dismiss(id), duration)
    return () => clearTimeout(timer)
  }, [id, duration, dismiss])

  return (
    <View style={[styles.toast, className === 'destructive' ? styles.destructive : styles.default]}>
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {action}
    </View>
  )
}

const styles = StyleSheet.create({
  toast: {
    padding: 16,
    margin: 8,
    borderRadius: 8,
    maxWidth: '85%',
  },
  default: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  destructive: {
    backgroundColor: '#fee2e2',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
  },
  description: {
    marginTop: 4,
    opacity: 0.8,
  },
})

export { Toast }

