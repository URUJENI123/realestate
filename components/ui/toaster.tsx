import React from 'react'
import { View } from 'react-native'
import { useToast } from './use-toast'
import { Toast } from './toast'

export function Toaster() {
  const { toasts } = useToast()

  return (
    <View style={{ position: 'absolute', top: 100, right: 16, left: 16, zIndex: 9999 }}>
      {toasts.map(function({
        id,
        title,
        description,
        action,
        ...props 
      }) {
        return (
          <Toast key={id} id={id} title={title} description={description} action={action} {...props} />
        )
      })}
    </View>
  )
}

