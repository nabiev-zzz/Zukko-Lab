import React from 'react';
import RiveCosmetic from './RiveCosmetic';
import {StyleSheet,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';
const PALETTES:Record<string,[string,string]>={legend:['#F5D77A','#95631C'],champion:['#FFE59B','#B77A22'],scholar:['#C7D9F8','#526EAA'],streak:['#FFB16D','#A84427'],mythic:['#D9B6FF','#6437A4'],phoenix:['#FFB078','#A83220'],cyber:['#83E9FF','#1765A0'],celestial:['#F9C5F0','#8254B6']};
const ICONS:Record<string,keyof typeof Ionicons.glyphMap>={legend:'medal',champion:'trophy',scholar:'school',streak:'flame',mythic:'diamond',phoenix:'flame',cyber:'hardware-chip',celestial:'star'};
export default function ProfileBadge({value,animationAssetKey,assetFormat}:{value:string;animationAssetKey?:string|null;assetFormat?:string}){
 const colors=PALETTES[value]??PALETTES.legend;const icon=ICONS[value]??'ribbon';
 if(assetFormat==='rive'&&animationAssetKey)return <View pointerEvents="none" style={styles.root}><RiveCosmetic assetKey={animationAssetKey} width={38} height={38}/></View>;
 return <View pointerEvents="none" style={styles.root}><LinearGradient colors={colors} style={styles.medal}><Ionicons name={icon} size={15} color="#241A35"/></LinearGradient></View>;
}
const styles=StyleSheet.create({root:{position:'absolute',right:3,bottom:0,zIndex:5,width:31,height:31,borderRadius:16,padding:2,backgroundColor:'#0C1016',alignItems:'center',justifyContent:'center'},medal:{width:27,height:27,borderRadius:14,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'rgba(255,255,255,.5)'}});
