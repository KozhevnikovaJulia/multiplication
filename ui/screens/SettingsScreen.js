import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { StyleSheet, View, ScrollView, Text, Dimensions, SafeAreaView, Image, Slider } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import settings from '../../assets/settings2.png'
import { setHard, setForSpeed } from '../../bll/reducer'
import { ToggleSwitch } from '../components/ToggleSwitch'
import { StartButton } from '../components/StartButton'
import { CustomSlider} from '../components/CustomSlider'

export const SettingsScreen = props => {
  const { navigation } = props
  const dispatch =useDispatch()

  const hard = useSelector(state => state.app.hard); 
  const forSpeed = useSelector(state => state.app.forSpeed); 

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
  const toggleSwitchSpeed = () => {
    dispatch(setForSpeed (!forSpeed))
  };
  const onPressTest = () => {
    navigation.navigate("TestScreenTab", {screen:"TestScreen", initial: false}) 
  }
  const onChangeHard =(values)=> {
    dispatch(setHard(values[0]))
  }
   return (
    <SafeAreaView style={styles.containerWrapper}>
      <LinearGradient colors={['#FFFBE7C7', '#B9F8D3', '#B9F8D3','#B9F8D3','#B9F8D3','#B9F8D3', '#B9F8D3', '#FFFBE7C7']} style={styles.linearGradient}>
        <ScrollView contentContainerStyle={styles.contentContainer} style={styles.scrollView}>
          <View style={styles.wrapper}>
               <View style={styles.titleBlock}>
                  <Image style={styles.img} source={settings}/>  
                  <Text style={styles.title}>Настройки</Text>  
               </View>
               <View style={styles.toggleWrapper}>
                     <Text style={styles.text}>без таймера</Text>        
                     <ToggleSwitch value={forSpeed} toggleSwitch={toggleSwitchSpeed}/>   
                     <Text style={styles.text}>с таймером</Text>                           
               </View>  
               {forSpeed &&
               <CustomSlider
                    min={1}
                    max={5}
                    LRpadding={20}
                    callback={onChangeHard}
                    single={true}
                    currentValue={hard}
               />
               }
               <StartButton onPress={onPressTest} icon={'test'} title={'Начать тренировку'}/>           
               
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
    height: Dimensions.get('window').height* .8,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'space-between',
  },
  toggleWrapper: {
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    width: Dimensions.get('window').width* .8
  },
  text: {
    fontSize: 20,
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
