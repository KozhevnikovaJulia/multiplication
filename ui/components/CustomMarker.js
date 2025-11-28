import React from 'react'
import { StyleSheet, Image } from 'react-native'
import whiteCircle from './../../assets/whiteCircle.png'

export const CustomMarker = props => {
  return (
    <Image
    style={styles.image}
    source={ whiteCircle }
  />
  );
};

const styles = StyleSheet.create({
image: {
  height: 35,
  width: 35,
},
});

