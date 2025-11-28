import React from 'react'
import { StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native'
import clear from '../../assets/clear.png'

export const ClearButton = props => {
  const { onPress } = props;
  
  return (
    <TouchableOpacity onPress={onPress} style={styles.appButtonContainer}>
        <Image
        style={styles.img}
        source={clear}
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
    maxHeight: Dimensions.get('window').height*.122,
    borderRadius:10
  },
  img: {
    width:60,
    height:60
  },
});

