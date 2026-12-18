import React from 'react';
import {StyleSheet,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import RiveCosmetic from './RiveCosmetic';
import { API_BASE_URL } from '../services/authService';
import {LinearGradient} from 'expo-linear-gradient';
const PALETTES:Record<string,[string,string]>={legend:['#F5D77A','#95631C'],champion:['#FFE59B','#B77A22'],scholar:['#C7D9F8','#526EAA'],streak:['#FFB16D','#A84427'],mythic:['#D9B6FF','#6437A4'],phoenix:['#FFB078','#A83220'],cyber:['#83E9FF','#1765A0'],celestial:['#F9C5F0','#8254B6']};
const ICONS:Record<string,keyof typeof Ionicons.glyphMap>={legend:'medal',champion:'trophy',scholar:'school',streak:'flame',mythic:'diamond',phoenix:'flame',cyber:'hardware-chip',celestial:'star'};
export default function ProfileBadge({value,animationAssetKey,animationUrl,assetFormat}:{value:string;animationAssetKey?:string|null;animationUrl?:string|null;assetFormat?:string}){
 const colors=PALETTES[value]??PALETTES.legend;const icon=ICONS[value]??'ribbon';
 const source=animationUrl||(animationAssetKey?`${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(animationAssetKey)}`:null);
 if(assetFormat==='rive'&&source)return <RiveCosmetic source={source} style={styles.riveRoot}/>;
 return <View pointerEvents="none" style={styles.root}><LinearGradient colors={colors} style={styles.medal}><Ionicons name={icon} size={15} color="#241A35"/></LinearGradient></View>;
}
const styles=StyleSheet.create({riveRoot:{position:'absolute',right:0,bottom:0,zIndex:5,width:48,height:48},root:{position:'absolute',right:3,bottom:0,zIndex:5,width:31,height:31,borderRadius:16,padding:2,backgroundColor:'#0C1016',alignItems:'center',justifyContent:'center'},medal:{width:27,height:27,borderRadius:14,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'rgba(255,255,255,.5)'}});
