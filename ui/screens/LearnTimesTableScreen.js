import React, { useState } from 'react'
import { StyleSheet, View, Text, Dimensions, SafeAreaView, ScrollView } from 'react-native'
import { NumberForLernButton } from '../components/NumberForLernButton'
import LinearGradient from 'react-native-linear-gradient'
import { data } from '../../data/data'

export const LearnTimesTableScreen = props => {
  const { navigation } = props;
  const [currentNumber, setCurrentNumber] = useState('1');

  const onPressLearnNumber = (number) => {
    setCurrentNumber(number)
  }
  const highestId = window.setTimeout(() => {
    for (let i = highestId; i >= 0; i--) {
      window.clearTimeout(i);
    }  
  }, 0);
  const highestIdTimer = window.setInterval(() => {
    for (let i = highestIdTimer; i >= 0; i--) {
      window.clearInterval(i);
    }  
  }, 0);
  const currentData = data[currentNumber]
   return (
    <SafeAreaView style={styles.containerWrapper}>
      <LinearGradient colors={['#FFFBE7C7', '#B9F8D3', '#B9F8D3','#B9F8D3','#B9F8D3','#B9F8D3', '#B9F8D3', '#FFFBE7C7']} style={styles.linearGradient}>
        <ScrollView contentContainerStyle={styles.contentContainer} style={styles.scrollView}> 
          <View style={styles.currentNumber}>
            <Text style={styles.title}>{currentNumber} Х</Text>        
         </View >
         <View style={styles.contentBlock}>            
            {currentData.map(item=> <Text key={item} style={styles.title}>{item}</Text>)}         
         </View >
         <View style={styles.buttonsBlock}>
            <View style={styles.buttonsBlockRow}>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('1')}} title={'1'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('2')}} title={'2'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('3')}} title={'3'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('4')}} title={'4'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('5')}} title={'5'}/>
            </View>
            <View style={styles.buttonsBlockRow}>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('6')}}  title={'6'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('7')}}  title={'7'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('8')}}  title={'8'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('9')}}  title={'9'}/>
              <NumberForLernButton onPress={()=>{onPressLearnNumber('10')}}  title={'10'}/>
            </View>
         </View>
       </ScrollView>  
      </LinearGradient>        
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    flex: 1, 
  }, 
  linearGradient: {
    flex: 1,
    marginTop:40,
    },
  buttonsBlockRow: {
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    width: Dimensions.get('window').width* .9,
  },
  buttonsBlock: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width* .2,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent: 'space-between',
  },
  contentBlock: {
    width: Dimensions.get('window').width* .9,
    height: Dimensions.get('window').height* .55,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent: 'center',
    marginBottom:20
  },
  currentNumber: {
    marginBottom:20
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black',
  },
  contentContainer: {
    paddingTop:40,
    paddingBottom:20,
    flexDirection:'column',
    alignItems:'center',
  },
  scrollView: {
     paddingHorizontal: 20,
  },
});
