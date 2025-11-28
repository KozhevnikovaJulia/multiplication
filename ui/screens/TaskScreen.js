import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { StyleSheet, View, Text, Dimensions, SafeAreaView, Image, ScrollView } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { NumberForAnswerButton} from '../components/NumberForAnswerButton'
import { AnswerButton } from '../components/AnswerButton'
import { ClearButton } from '../components/ClearButton'
import { ArrowButton } from '../components/ArrowButton'
import { setAnswer, setCurrentAnswer, setCurrentQustion, setTimer } from '../../bll/reducer'
import clockPink from '../../assets/clockPink.png'
import { useFocusEffect } from '@react-navigation/native'
import { findTime } from '../../halpers'

export const TaskScreen = props => {
  const { navigation } = props;  
  const [currentAnswerDone, setCurrentAnswerDone] = useState(false); 

  const currentAnswer = useSelector(state => state.app.currentAnswer);
  const currentQustion = useSelector(state => state.app.currentQustion);
  const answer = useSelector(state => state.app.answer);
  const firstMultiplier = useSelector(state => state.app.firstMultiplier);
  const secondMultiplier = useSelector(state => state.app.secondMultiplier);
  const hard = useSelector(state => state.app.hard); 
  const forSpeed = useSelector(state => state.app.forSpeed); 
  const timer = useSelector(state => state.app.timer); 
  const dispatch =useDispatch()

  const onPressAnswerNumber = (number) => {
    const updateCurrentAnswer = currentAnswer.concat(number)
    dispatch(setCurrentAnswer(updateCurrentAnswer))
  }
  const onPressAnswerButton = () => {
    if (currentQustion<15 ) {
      dispatch(setCurrentQustion(currentQustion+1))
      const updateAnswer = {...answer}   
      updateAnswer[currentQustion] = currentAnswer
      dispatch(setAnswer(updateAnswer))
      dispatch(setCurrentAnswer(''))
    } else if (currentQustion===15) {      
      const updateAnswer = {...answer}   
      updateAnswer[currentQustion] = currentAnswer
      dispatch(setAnswer(updateAnswer))
      dispatch(setCurrentAnswer(''))
      dispatch(setCurrentQustion(15))
      navigation.navigate("TestScreenTab", {screen:"ResultScreen", initial: false})
    }
  }

  const onPressClear = () => {
    const updateCurrentAnswer = currentAnswer.substring(0, currentAnswer.length - 1)
    dispatch(setCurrentAnswer(updateCurrentAnswer))
  }
  const onPressNextArrow = () => {
    if(currentQustion<15) {
      dispatch(setCurrentQustion(currentQustion+1))
      dispatch(setCurrentAnswer(''))
    } else {
      dispatch(setCurrentQustion(15))
      dispatch(setCurrentAnswer(''))
    }
  }
  const onPressBackArrow = () => {
    if(currentQustion>1) {
      dispatch(setCurrentQustion(currentQustion-1))
      dispatch(setCurrentAnswer(''))
    } else {
      dispatch(setCurrentQustion(1))
      dispatch(setCurrentAnswer(''))
    }
  }

  useFocusEffect(
    React.useCallback(() => {
    if(hard===1 && forSpeed) {
      const timer1 = setTimeout(() => navigation.navigate("TestScreenTab", {screen:"ResultScreen", initial: false}), 60000)      
      return () => clearTimeout(timer1);
    } else if(hard===2 && forSpeed) {
      const timer2 = setTimeout(() => navigation.navigate("TestScreenTab", {screen:"ResultScreen", initial: false}), 120000)
      return () => clearTimeout(timer2);        
    } else if(hard===3 && forSpeed) {
      const timer3 = setTimeout(() => navigation.navigate("TestScreenTab", {screen:"ResultScreen", initial: false}), 180000)
      return () => clearTimeout(timer3);        
    } else if(hard===4 && forSpeed) {
      const timer4 = setTimeout(() => navigation.navigate("TTestScreenTab", {screen:"ResultScreen", initial: false}), 240000)
      return () => clearTimeout(timer4);        
    } else if(hard===5 && forSpeed) {
      const timer5 = setTimeout(() => navigation.navigate("TestScreenTab", {screen:"ResultScreen", initial: false}), 300000)
      return () => clearTimeout(timer5);     
    } else if (!forSpeed) {
      let timer6 = setTimeout(() => {},1000)
      return () => clearTimeout(timer6);
    }
      return () => {};
    }, [forSpeed, hard])
  );

  useFocusEffect(
    React.useCallback(() => {
       const time = findTime(forSpeed, hard)
        dispatch(setTimer(time))   
      return () => {};
    }, [forSpeed, hard])
  );

  useEffect(() => {
    if (forSpeed && timer > 1 ) {
      const tic = window.setInterval(() => {
        dispatch(setTimer(timer-1))
      }, 1000);
      return () => clearInterval(tic);
    }   
  }, [timer, forSpeed, hard]);

  useEffect(() => {
   const currentAnswerIsDone = answer[currentQustion] !== '' ? true : false
   setCurrentAnswerDone(currentAnswerIsDone)
    }, [ answer, currentQustion ]);  

   return (
    <SafeAreaView style={styles.containerWrapper}>
      <LinearGradient colors={['#FFFBE7C7', '#B9F8D3', '#B9F8D3','#B9F8D3','#B9F8D3','#B9F8D3', '#B9F8D3', '#FFFBE7C7']} style={styles.linearGradient}>
       <ScrollView contentContainerStyle={styles.contentContainer} style={styles.scrollView}>
         <View style={styles.clockWrapper}>             
              <View style={styles.clock}>
                 {forSpeed && <Image style={styles.img} source={clockPink}/> }
                 {forSpeed && <Text style={styles.titleClock}>{timer} </Text> }                                      
              </View >
              <View style={styles.clockBlock}>
                 <Text style={currentAnswerDone ? styles.titleBlue : styles.title }>{currentQustion} из 15</Text>        
              </View >
         </View>
         <View style={styles.contentBlock}>
          <View style={styles.content}>
             <Text style={currentAnswerDone ? styles.titleBlue : styles.title }>{firstMultiplier[currentQustion]} Х {secondMultiplier[currentQustion]}= {currentAnswerDone ? answer[currentQustion] :currentAnswer } </Text>                  
          </View>    
         </View >         
         <View style={styles.buttonsBlockWrapper}>
             <View style={styles.buttonsBlock}>
                <View style={styles.buttonsBlockRow}>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('1')}} title={'1'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('2')}} title={'2'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('3')}} title={'3'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('4')}} title={'4'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('5')}} title={'5'}/>
                </View>
                <View style={styles.buttonsBlockRow}>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('6')}}  title={'6'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('7')}}  title={'7'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('8')}}  title={'8'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('9')}}  title={'9'}/>
                  <NumberForAnswerButton onPress={()=>{onPressAnswerNumber('0')}}  title={'0'}/>
                </View>
              </View>
              <ClearButton onPress={onPressClear}/>
         </View>                
         <View style={styles.nextButtonsBlock}>
            <ArrowButton onPress={onPressBackArrow} direction={'left'}/>
            <AnswerButton onPress={onPressAnswerButton} isDisabled={currentAnswerDone ? true : false} title={'Ответить'}/>            
            <ArrowButton onPress={onPressNextArrow} direction={'right'}/>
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
  content: {
    height: Dimensions.get('window').height* .3,
    display:'flex',
    alignItems:'center',
    justifyContent: 'center',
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
    width: Dimensions.get('window').width* .7,
  },
  buttonsBlock: {
    height: Dimensions.get('window').height* .12,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent: 'space-between',
    marginBottom:20
  },
  contentBlock: {
    height: Dimensions.get('window').height* .45,
    display:'flex',
    flexDirection:'column',
    alignItems:'center',
    justifyContent: 'space-between',
  },
  clockBlock: {
    width: Dimensions.get('window').width* .6,
    marginLeft:20
  },
  clock: {
    width: Dimensions.get('window').width* .3,
    display:'flex',
    flexDirection:'row',
    alignItems:'center'
  },
  titleClock: {
    fontSize:25,
    fontWeight:'bold',
    color:'#E78EA9'
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'black'
  },
  titleBlue: {
    fontSize:25,
    fontWeight:'bold',
    color:'blue'
  },
  buttonsBlockWrapper: {
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    width: Dimensions.get('window').width* .9,
  },
  nextButtonsBlock: {
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    width: Dimensions.get('window').width* .9,
    marginBottom:20
  },
  img: {
    width:50,
    height: 50
  },
  clockWrapper: {
    display: 'flex',
    flexDirection:'row',
    alignItems:'center',
    width: Dimensions.get('window').width* .9,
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
