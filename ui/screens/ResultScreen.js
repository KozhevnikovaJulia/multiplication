import React from 'react';
import {useSelector} from 'react-redux';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {numbers15} from '../../data/data';

export const ResultScreen = props => {
  const {navigation} = props;
  const answer = useSelector(state => state.app.answer);
  const firstMultiplier = useSelector(state => state.app.firstMultiplier);
  const secondMultiplier = useSelector(state => state.app.secondMultiplier);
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
  const correctResultArr = [];

  for (let i = 0; i < 16; i++) {
    const correctAnswer =
      +firstMultiplier[i] * +secondMultiplier[i] === +answer[i] ? true : false;
    correctAnswer && correctResultArr.push(1);
  }
  return (
    <SafeAreaView style={styles.containerWrapper}>
      <LinearGradient
        colors={[
          '#FFFBE7C7',
          '#B9F8D3',
          '#B9F8D3',
          '#B9F8D3',
          '#B9F8D3',
          '#B9F8D3',
          '#B9F8D3',
          '#FFFBE7C7',
        ]}
        style={styles.linearGradient}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          style={styles.scrollView}>
          <View style={styles.currentTitle}>
            <Text style={styles.title}>
              Твой результат {correctResultArr.length} верных ответов
            </Text>
          </View>
          <View style={styles.contentBlock}>
            {numbers15.map(item => {
              const correctAnswer =
                +firstMultiplier[item] * +secondMultiplier[item] ===
                +answer[item]
                  ? true
                  : false;
              return (
                <Text key={item} style={styles.title}>
                  {firstMultiplier[item]} Х {secondMultiplier[item]} ={' '}
                  <Text
                    style={correctAnswer ? styles.titleGreen : styles.titleRed}>
                    {answer[item]}
                  </Text>
                </Text>
              );
            })}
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
    marginTop: 40,
  },
  contentBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentTitle: {},
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'black',
  },
  titleGreen: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'green',
  },
  titleRed: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'red',
  },
  contentContainer: {
    paddingTop: 40,
    paddingBottom: 10,
    flexDirection: 'column',
    alignItems: 'center',
  },
  scrollView: {
    paddingHorizontal: 20,
  },
});
