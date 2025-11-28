import React from 'react'
import { StyleSheet, View, Text, Dimensions, SafeAreaView, Image, ScrollView } from 'react-native'
import { StartButton } from '../components/StartButton'
import LinearGradient from 'react-native-linear-gradient'
import mult from '../../assets/mult.png'

export const HomeScreen = props => {
  const { navigation } = props;
  const onPressLearn = () => {
    navigation.navigate('LearnTimesTableScreen')
  }
  const onPressTest = () => {
    navigation.navigate("TestScreenTab", {screen:"TestScreen", initial: false})
  }
  const onPressSettings = () => {
    navigation.navigate('SettingsScreen')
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
  return (
    <SafeAreaView style={styles.containerWrapper}>      
     <LinearGradient colors={['#FFFBE7C7', '#B9F8D3', '#B9F8D3','#B9F8D3','#B9F8D3','#B9F8D3', '#B9F8D3', '#FFFBE7C7']} style={styles.linearGradient}>
      <ScrollView contentContainerStyle={styles.contentContainer} style={styles.scrollView}> 
        <View style={styles.wrapper}>
           <View style={styles.titleBlock}>
              <Image style={styles.img} source={mult}/>  
              <Text style={styles.title}>Таблица Умножения</Text>  
              <Text style={styles.title}>(тренажер)</Text>  
           </View>
             
           <StartButton onPress={onPressLearn} icon={'book'} title={'Учить'}/> 
           <StartButton onPress={onPressSettings} icon={'settings'} title={'Настройки'}/> 
           <StartButton onPress={onPressTest} icon={'test'} title={'Тренироваться'}/> 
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
  img: {
    width:80,
    height:80
  },
  titleBlock: {
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
  },
  linearGradient: {
    flex: 1,
    marginTop:40,  
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
  wrapper: {
    height: Dimensions.get('window').height* .7,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'space-between',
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
