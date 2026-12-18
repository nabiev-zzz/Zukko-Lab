import React,{useEffect} from 'react';
import {Image,StyleSheet,View} from 'react-native';
import {API_BASE_URL} from '../services/authService';
import RiveCosmetic from './RiveCosmetic';
import Animated,{Easing,useAnimatedStyle,useSharedValue,withRepeat,withSequence,withTiming} from 'react-native-reanimated';
const PALETTES:Record<string,{main:string;light:string;shade:string;glow:string}>={
 white_angel:{main:'#F7F7FF',light:'#FFFFFF',shade:'#C8D4E8',glow:'#DCEBFF'},
 black_demon:{main:'#20202C',light:'#555064',shade:'#0C0C14',glow:'#8A4BCE'},
 blue_neon:{main:'#20C8F5',light:'#B5F5FF',shade:'#1764B5',glow:'#2CD9FF'},
 golden:{main:'#D7A83C',light:'#FFE9A6',shade:'#8F5D17',glow:'#F4C75E'},
 celestial_premium:{main:'#D9D2FF',light:'#FFFFFF',shade:'#8A75D7',glow:'#BCA9FF'},
};
const FEATHERS=[0,1,2,3,4,5,6];
export default function ProfileWings({value,active=true,assetKey,animationAssetKey,animationUrl,assetFormat}:{value:string;active?:boolean;assetKey?:string|null;animationAssetKey?:string|null;animationUrl?:string|null;assetFormat?:string}){
 const colors=PALETTES[value]??PALETTES.white_angel;const flap=useSharedValue(0);
 useEffect(()=>{if(!active){flap.value=0;return}flap.value=withRepeat(withSequence(withTiming(1,{duration:1900,easing:Easing.inOut(Easing.sin)}),withTiming(0,{duration:1900,easing:Easing.inOut(Easing.sin)})),-1,false);return()=>{flap.value=0}},[active,flap]);
 const left=useAnimatedStyle(()=>({transform:[{rotate:(-12-flap.value*5)+'deg'},{scaleY:1+flap.value*.025}]}));
 const right=useAnimatedStyle(()=>({transform:[{scaleX:-1},{rotate:(-12-flap.value*5)+'deg'},{scaleY:1+flap.value*.025}]}));
 const feather=(i:number)=>({position:'absolute' as const,left:3+i*8,top:8+i*9,width:21-i*.9,height:48-i*4,borderRadius:20,backgroundColor:i%2?colors.main:colors.light,borderWidth:1,borderColor:colors.shade,transform:[{rotate:(-48+i*10)+'deg'}]});
 const riveSource=animationUrl||(animationAssetKey?`${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(animationAssetKey)}`:null);
 return <View pointerEvents="none" style={styles.root}>
  {assetFormat==='rive'&&riveSource?<RiveCosmetic source={riveSource} paused={!active} style={styles.riveStage}/>:assetKey?<Animated.View style={[styles.assetStage,left]}><Image source={{uri:`${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(assetKey)}`}} resizeMode="contain" style={styles.assetImage}/></Animated.View>:<><Animated.View style={[styles.wing,styles.left,left]}>{FEATHERS.map(i=><View key={i} style={feather(i)}/>)}</Animated.View><Animated.View style={[styles.wing,styles.right,right]}>{FEATHERS.map(i=><View key={i} style={feather(i)}/>)}</Animated.View></>}
  <View style={[styles.glow,{backgroundColor:colors.glow}]}/>
 </View>
}
const styles=StyleSheet.create({root:{position:'absolute',width:186,height:112,left:-29,top:8,alignItems:'center',justifyContent:'center',zIndex:0,overflow:'visible'},wing:{position:'absolute',top:9,width:78,height:91,borderRadius:50,overflow:'visible'},assetStage:{position:'absolute',width:186,height:112,left:0,top:0},assetImage:{width:'100%',height:'100%'},riveStage:{position:'absolute',width:186,height:112,left:0,top:0},left:{left:0},right:{right:0},glow:{position:'absolute',width:65,height:65,borderRadius:50,opacity:.09,zIndex:-1}});
