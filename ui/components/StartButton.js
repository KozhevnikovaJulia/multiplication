import React from 'react'
import { StyleSheet, TouchableOpacity, Image, Text, View, Dimensions } from 'react-native'
import book from '../../assets/book.png'
import test from '../../assets/test.png'
import start from '../../assets/start.png'
import settings from '../../assets/settings.png'
import { COLORS } from '../../assets/styles/styles'

export const StartButton = props => {
  const { icon, onPress, title, disabled } = props;

  const findIcon = () => {
    if (icon==='book') {
      return book
    } else if (icon==='test') {
      return test
    } else if (icon === 'settings') {
      return settings
    } else if (icon === 'start') {
      return start
    }
  }
  
  return  disabled ?
                 <View style={[styles.appButtonContainer, styles.disabled] }>
                     <Image
                     style={styles.img}
                     source={findIcon()}
                     />
                     <View style={styles.titleWrapper}>
                         <Text style={styles.title}>{title}</Text>
                     </View>      
                 </View>  
                    :
                 <TouchableOpacity onPress={onPress} style={styles.appButtonContainer}>
                      <Image
                      style={styles.img}
                      source={findIcon()}
                      />
                      <View style={styles.titleWrapper}>
                         <Text style={styles.title}>{title}</Text>
                      </View>      
                 </TouchableOpacity>    
};

const styles = StyleSheet.create({
  appButtonContainer: {
    flex: 1,
    display: 'flex',
    flexDirection:'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.yellow,
    maxHeight: Dimensions.get('window').height*.13,
    borderRadius:10
  },
  disabled: {
    backgroundColor:COLORS.grey,
  },
  img: {
    width:80,
    height:80
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
  titleWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width:200,
  }
});

