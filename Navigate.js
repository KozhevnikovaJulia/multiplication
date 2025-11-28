import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { HomeScreen } from './ui/screens/HomeScreen'
import { TestScreen } from './ui/screens/TestScreen'
import { ResultScreen } from './ui/screens/ResultScreen'
import { TaskScreen } from './ui/screens/TaskScreen' 
import { SettingsScreen } from './ui/screens/SettingsScreen'
import { LearnTimesTableScreen } from './ui/screens/LearnTimesTableScreen'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View, Image } from 'react-native'
import home from './assets/home.png'
import book from './assets/book.png'
import test from './assets/test.png'
import homePink from './assets/homePink.png'
import bookPink from './assets/bookPink.png'
import testPink from './assets/testPink.png'
import settings from './assets/settings.png'
import settingsPink from './assets/settingsPink.png'
import { setAnswer, setCurrentAnswer, setCurrentQustion } from './bll/reducer'

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TestStack() {
  return (
    <Stack.Navigator>      
      <Stack.Screen name='TestScreen' component={TestScreen} options={{ headerShown: false }} /> 
      <Stack.Screen name='TaskScreen' component={TaskScreen} options={{ headerShown: false }} />   
      <Stack.Screen name='ResultScreen' component={ResultScreen} options={{ headerShown: false }} />    
    </Stack.Navigator>
  );
}

export const Navigate = () => {
  const dispatch =useDispatch()
 
    return (
      <NavigationContainer>
           <Tab.Navigator screenOptions={{
            tabBarActiveTintColor:'#E78EA9',
            tabBarInactiveTintColor:'black',
            tabBarItemStyle:{fontSize:20},
            headerShown: false,
            tabBarStyle: { position: 'absolute', top:0, backgroundColor:'#FFFBE7C7'}}}>
               <Tab.Screen 
               name="HomeScreen"
               component={HomeScreen}
               options={{
                tabBarShowLabel:false,
                tabBarIcon: ({focused}) => (
                  <Image style={styles.img} source={focused ? homePink : home}/>
                ),
              }} 
               listeners={({ navigation, route }) => ({
                 tabPress: () => {
                   dispatch(setAnswer({1:'',2:'',3:'', 4:'',5:'',6:'',7:'',8:'',9:'',10:'',11:'',12:'',13:'',14:'',15:''}
                    ))
                   dispatch(setCurrentAnswer(''))
                   dispatch(setCurrentQustion(1))
                                 },
               })} />
               <Tab.Screen 
               name="LearnTimesTableScreen" 
               component={LearnTimesTableScreen}
               options={{
                tabBarShowLabel:false,
                tabBarIcon: ({focused}) => (
                  <Image style={styles.img} source={focused ? bookPink : book}/>
                ),
              }}
              listeners={({ navigation, route }) => ({
                tabPress: () => {
                  dispatch(setAnswer({1:'',2:'',3:'', 4:'',5:'',6:'',7:'',8:'',9:'',10:'',11:'',12:'',13:'',14:'',15:''}
                   ))
                  dispatch(setCurrentAnswer(''))
                  dispatch(setCurrentQustion(1))
                                },
              })}   />
                <Tab.Screen 
               name="SettingsScreen"
               component={SettingsScreen}
               options={{
                tabBarShowLabel:false,
                tabBarIcon: ({focused}) => (
                  <Image style={styles.img} source={focused ? settingsPink : settings}/>
                ),
              }}
               listeners={({ navigation, route }) => ({
                 tabPress: () => {
                   dispatch(setAnswer({1:'',2:'',3:'', 4:'',5:'',6:'',7:'',8:'',9:'',10:'',11:'',12:'',13:'',14:'',15:''}
                    ))
                   dispatch(setCurrentAnswer(''))
                   dispatch(setCurrentQustion(1))
                                 },
               })}  
                />
                 <Tab.Screen 
                 name="TestScreenTab"
                 component={TestStack}
                 options={{
                  tabBarShowLabel:false,
                  tabBarIcon: ({focused}) => (
                    <Image style={styles.img} source={focused ? testPink : test}/>
                  ),
                }}
                 listeners={({ navigation, route }) => ({
                   tabPress: () => {
                     dispatch(setAnswer({1:'',2:'',3:'', 4:'',5:'',6:'',7:'',8:'',9:'',10:'',11:'',12:'',13:'',14:'',15:''}
                      ))
                     dispatch(setCurrentAnswer(''))
                     dispatch(setCurrentQustion(1))
                     navigation.navigate("TestScreenTab", {screen:"TestScreen", initial: false})
                                   },
                 })}  
                  />             
           </Tab.Navigator>
      </NavigationContainer>   
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    textAlign: 'center',
  },
  img: {
    width:30,
    height:30
  }
});