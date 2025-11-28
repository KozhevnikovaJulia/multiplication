import React from 'react'
import { StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native'
import left from '../../assets/left.png'
import right from '../../assets/right.png'

export const ArrowButton = props => {
  const { onPress, direction } = props;
  
  return (
    <TouchableOpacity onPress={onPress} style={styles.appButtonContainer}>
        <Image
        style={styles.img}
        source={direction === 'right' ? right : left}
      />  
    </TouchableOpacity>   
  );
};

const styles = StyleSheet.create({
  appButtonContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#FFFBE7C7',      
    maxWidth: Dimensions.get('window').width*.18,
    maxHeight: Dimensions.get('window').width*.22,
    borderRadius:10
  },
  img: {
    width:80,
    height:80
  },
});

