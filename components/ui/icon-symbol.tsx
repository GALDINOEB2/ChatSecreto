// Alternativa para usar MaterialIcons no Android e na web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<
  SymbolViewProps['name'],
  ComponentProps<typeof MaterialIcons>['name']
>;
type IconSymbolName = keyof typeof MAPPING;

/**
* Adicione seus mapeamentos de Símbolos SF para Ícones do Material aqui.

* - veja Ícones do Material no [Diretório de Ícones](https://icons.expo.fyi).

* - veja Símbolos SF no aplicativo [Símbolos SF](https://developer.apple.com/sf-symbols/).
*/
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
} as IconMapping;

/**

* Um componente de ícone que usa símbolos nativos do SF no iOS e ícones do Material no Android e na web.

* Isso garante uma aparência consistente em todas as plataformas e o uso ideal de recursos.

* Os nomes dos ícones são baseados em símbolos do SF e exigem mapeamento manual para ícones do Material.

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
  return (
    <MaterialIcons
      color={color}
      size={size}
      name={MAPPING[name]}
      style={style}
    />
  );
}
