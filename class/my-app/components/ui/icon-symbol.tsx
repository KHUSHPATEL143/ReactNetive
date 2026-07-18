// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'arrow.up.right.square.fill': 'open-in-new',
  'arrow.up.right.square': 'open-in-new',
  'gearshape.fill': 'settings',
  'gearshape': 'settings',
  'person.crop.circle.fill': 'account-circle',
  'person.crop.circle': 'account-circle',
  'chevron.left': 'chevron-left',
  'chevron.right': 'chevron-right',
  'chevron.left.2': 'keyboard-double-arrow-left',
  'chevron.right.2': 'keyboard-double-arrow-right',
  'chevron.compact.left': 'keyboard-arrow-left',
  'chevron.compact.right': 'keyboard-arrow-right',
  'chevron.compact.down': 'keyboard-arrow-down',
  'chevron.compact.up': 'keyboard-arrow-up',
  'arrow.left': 'arrow-back',
  'arrow.right': 'arrow-forward',
  'arrow.up': 'arrow-upward',
  'arrow.down': 'arrow-downward',
  'arrow.up.left': 'arrow-upward',
  'arrow.up.right': 'arrow-upward',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
