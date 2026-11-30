import { useWindowDimensions } from 'react-native';
import { wideBreakpoint } from './tokens';

/** One column on phones, two on tablets and landscape. */
export function useColumns(): number {
  const { width } = useWindowDimensions();
  return width >= wideBreakpoint ? 2 : 1;
}
