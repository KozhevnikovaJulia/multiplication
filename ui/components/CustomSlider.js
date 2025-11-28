import React, { useState } from 'react'
import { StyleSheet, View, Text, Dimensions } from 'react-native'
import { ItemSlider } from './ItemSlider'
import { CustomMarker } from './CustomMarker'
import MultiSlider from '@ptomasroos/react-native-multi-slider'

export const CustomSlider = props => {
  const {min, max, single, callback, LRpadding, currentValue } = props

  const [multiSliderValue, setMultiSliderValue] = useState([min, currentValue])
  const [first, setFirst] = useState(min)
  const [second, setSeckond] = useState(max)
  
  const multiSliderValuesChange = values => {
    if(single ){
      setSeckond(values[0])
    }else{
      setMultiSliderValue(values)
      setFirst(values[0])
      setSeckond(values[1])
    }
    callback(values)
 }
  const renderScale=()=> {
   const items = [];
   for (let i=min; i <= max; i++) {
       items.push(
           <ItemSlider 
               value = {i}
               first = {first}
               second = {second}
           />
       );
   }
   return items;
  }
  return (
    <View>
        <View style={[styles.column,{marginLeft:LRpadding,marginRight:LRpadding}]}>
            {renderScale()}
        </View>
        <View style={styles.container}>
    
            <MultiSlider
                trackStyle={{backgroundColor:'grey', height:10, borderRadius:15}}
                selectedStyle={{backgroundColor:"pink", height:10, borderRadius:15}}
                values={ single ?
                    [multiSliderValue[1]] : 
                 [multiSliderValue[0],multiSliderValue[1]]}
                sliderLength={Dimensions.get('window').width-LRpadding*2}
                onValuesChange={multiSliderValuesChange}
                min={min}
                max={max}
                step={1}
                allowOverlap={false}
                customMarker={CustomMarker}
                snapped={true}
            />
         </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
},
column:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent: 'space-between',
    bottom:-20,
},
active:{
    textAlign: 'center',
    fontSize:20,
    color:'#5e5e5e',
},
inactive:{
    textAlign: 'center',
    fontWeight:'normal',
    color:'#bdc3c7',
},
line:{
    textAlign: 'center',
}
});

