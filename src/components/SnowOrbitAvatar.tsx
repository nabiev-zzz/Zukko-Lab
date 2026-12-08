import React from 'react';
import { type ViewStyle } from 'react-native';
import AvatarFrame from './AvatarFrame';
interface Props { active?: boolean; size?: number; children: React.ReactNode; style?: ViewStyle; }
export default function SnowOrbitAvatar({ active = false, size = 96, children, style }: Props) {
  return <AvatarFrame frame={active ? 'snow_orbit' : null} size={size} animated={active} style={style}>{children}</AvatarFrame>;
}
