import React from 'react'
import { StyleSheet, View, Text } from 'react-native'

export const ItemSlider = props => {
  const { value, first, second } = props;
  
  const checkActive = ()=>{
    if(value >= first && value <= second) {
      return true 
    } else {
      return false 
    }
  }
  return (
    <View>
        <Text style={ [ checkActive() ? styles.active : styles.inactive]}>{value} </Text>  
        <Text style={ [ checkActive() ? styles.active : styles.inactive]}>мин. </Text>      
    </View>
  );
};

const styles = StyleSheet.create({
  active:{
    textAlign: 'center',
    fontSize:20,
    bottom:20,
    color:'black',
    fontWeight: 'bold'
},
inactive:{
    flex:1,
    textAlignVertical: 'center',
    textAlign: 'center',
    fontWeight:'normal',
    color:'#bdc3c7',
    bottom:10,
},
});

