import React from 'react'
import { StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native'

export const NumberForAnswerButton = props => {
  const { onPress, title  } = props;
  
  return (
    <TouchableOpacity onPress={onPress} style={styles.appButtonContainer}>
         <Text style={styles.title}>{title}</Text>        
    </TouchableOpacity>   
  );
};

const styles = StyleSheet.create({
  appButtonContainer: {
    flex: 1,
    display: 'flex',
    flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#FFFBE7C7',   
    maxWidth: Dimensions.get('window').width*.12,
    height: Dimensions.get('window').height*.054,
    borderRadius:5
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
});

