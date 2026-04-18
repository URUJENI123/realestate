import * as React from 'react'
import { View } from 'react-native'

export function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      className={className}
      {...props}
    />
  )
}

export function ResizablePanel({
  ...props
}: React.ComponentProps<typeof View>) {
  return <View {...props} />
}

export function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof View> & {
  withHandle?: boolean
}) {
  return (
    <View
      className={className}
      {...props}
    />
  )
}

