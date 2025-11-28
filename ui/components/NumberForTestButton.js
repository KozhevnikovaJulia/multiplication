import React from 'react'
import { useSelector } from 'react-redux'
import { StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native'

export const NumberForTestButton = props => {
  const { onPress, title  } = props;
  const numbersForTestArr = useSelector(state => state.app.numbersForTestArr);
  const currentButtonIsSelect = numbersForTestArr[title] ? true : false

  return (
    <TouchableOpacity onPress={onPress} style={currentButtonIsSelect ? styles.appButtonContainerSelect : styles.appButtonContainer}>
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
    maxWidth: Dimensions.get('window').width*.29,
    minWidth: Dimensions.get('window').width*.29,
    height: Dimensions.get('window').height*.13,
    borderRadius:10
  },
  appButtonContainerSelect: {
    flex: 1,
    display: 'flex',
    flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#E78EA9',
    maxWidth: Dimensions.get('window').width*.29,
    minWidth: Dimensions.get('window').width*.29,
    height: Dimensions.get('window').height*.13,
    borderRadius:10
  },  
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
});

