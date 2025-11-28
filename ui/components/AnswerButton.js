import React from 'react'
import { StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native'

export const AnswerButton = props => {
  const { onPress, isDisabled, title } = props;
  
  return (
    <TouchableOpacity onPress={onPress} style={isDisabled  ? styles.appButtonDisabled : styles.appButtonContainer} disabled={isDisabled}>
        <Text style={styles.title}>{title}</Text>   
    </TouchableOpacity>   
  );
};

const styles = StyleSheet.create({
  appButtonContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#E78EA9',
    maxWidth: Dimensions.get('window').width*.49,
    maxHeight: Dimensions.get('window').height*.13,
    borderRadius:10
  },
  appButtonDisabled: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'gray',
    maxWidth:200,
    minWidth:150,
    maxHeight:100,
    borderRadius:10
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
});

