import { Text, type TextProps } from 'react-native';
import { typography } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';

type Variant = keyof typeof typography;

type Props = TextProps & {
  variant?: Variant;
  muted?: boolean;
  color?: string;
};

/** Text that always uses the theme's type scale and colours. */
export function AppText({ variant = 'body', muted = false, color, style, ...rest }: Props) {
  const { colors } = useTheme();
  return (
    <Text
      style={[typography[variant], { color: color ?? (muted ? colors.textMuted : colors.text) }, style]}
      {...rest}
    />
  );
}
