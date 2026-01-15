import { requireNativeViewManager } from 'expo-modules-core';
import * as React from 'react';
import { ViewProps } from 'react-native';

export type CustomWebviewProps = ViewProps

const NativeView: React.ComponentType<CustomWebviewProps> =
  requireNativeViewManager('CustomWebview');

export default function CustomWebviewView(props: CustomWebviewProps) {
  return <NativeView {...props} />;
}
