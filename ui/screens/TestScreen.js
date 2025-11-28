import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NumberForTestButton} from '../components/NumberForTestButton';
import {StartButton} from '../components/StartButton';
import {
  setNumbersForTestArr,
  setFirstMultiplier,
  setSecondMultiplier,
} from '../../bll/reducer';
import {numbers10} from '../../data/data';
import {useFocusEffect} from '@react-navigation/native';

export const TestScreen = props => {
  const {navigation} = props;
  const numbersForTestArr = useSelector(state => state.app.numbersForTestArr);
  const [someNumberIsSelect, setSomeNumberIsSelect] = useState(false);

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
  const dispatch = useDispatch();
  const onPressStartTest = () => {
    navigation.navigate('TestScreenTab', {
      screen: 'TaskScreen',
      initial: false,
    });
  };
  const onSelectNumberForTets = number => {
    const updatedArr = {...numbersForTestArr};
    updatedArr[number] = !updatedArr[number];
    dispatch(setNumbersForTestArr(updatedArr));

    const selectedNumbersForTestArr = [];
    numbers10.map(item => {
      updatedArr[item] === true && selectedNumbersForTestArr.push(item);
      return item;
    });
    const updateFirstMultiplier = {
      1: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      2: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      3: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      4: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      5: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      6: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      7: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      8: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      9: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      10: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      11: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      12: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      13: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      14: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
      15: selectedNumbersForTestArr[
        Math.floor(Math.random() * selectedNumbersForTestArr.length)
      ],
    };
    dispatch(setFirstMultiplier(updateFirstMultiplier));

    const updateSecondMultiplier = {
      1: numbers10[Math.floor(Math.random() * numbers10.length)],
      2: numbers10[Math.floor(Math.random() * numbers10.length)],
      3: numbers10[Math.floor(Math.random() * numbers10.length)],
      4: numbers10[Math.floor(Math.random() * numbers10.length)],
      5: numbers10[Math.floor(Math.random() * numbers10.length)],
      6: numbers10[Math.floor(Math.random() * numbers10.length)],
      7: numbers10[Math.floor(Math.random() * numbers10.length)],
      8: numbers10[Math.floor(Math.random() * numbers10.length)],
      9: numbers10[Math.floor(Math.random() * numbers10.length)],
      10: numbers10[Math.floor(Math.random() * numbers10.length)],
      11: numbers10[Math.floor(Math.random() * numbers10.length)],
      12: numbers10[Math.floor(Math.random() * numbers10.length)],
      13: numbers10[Math.floor(Math.random() * numbers10.length)],
      14: numbers10[Math.floor(Math.random() * numbers10.length)],
      15: numbers10[Math.floor(Math.random() * numbers10.length)],
    };
    dispatch(setSecondMultiplier(updateSecondMultiplier));
  };

  useFocusEffect(
    React.useCallback(() => {
      const selectedNumbersForTestArr = [];
      numbers10.map(item => {
        numbersForTestArr[item] === true &&
          selectedNumbersForTestArr.push(item);
        return item;
      });

      const updateFirstMultiplier = {
        1: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        2: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        3: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        4: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        5: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        6: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        7: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        8: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        9: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        10: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        11: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        12: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        13: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        14: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
        15: selectedNumbersForTestArr[
          Math.floor(Math.random() * selectedNumbersForTestArr.length)
        ],
      };
      dispatch(setFirstMultiplier(updateFirstMultiplier));

      const updateSecondMultiplier = {
        1: numbers10[Math.floor(Math.random() * numbers10.length)],
        2: numbers10[Math.floor(Math.random() * numbers10.length)],
        3: numbers10[Math.floor(Math.random() * numbers10.length)],
        4: numbers10[Math.floor(Math.random() * numbers10.length)],
        5: numbers10[Math.floor(Math.random() * numbers10.length)],
        6: numbers10[Math.floor(Math.random() * numbers10.length)],
        7: numbers10[Math.floor(Math.random() * numbers10.length)],
        8: numbers10[Math.floor(Math.random() * numbers10.length)],
        9: numbers10[Math.floor(Math.random() * numbers10.length)],
        10: numbers10[Math.floor(Math.random() * numbers10.length)],
        11: numbers10[Math.floor(Math.random() * numbers10.length)],
        12: numbers10[Math.floor(Math.random() * numbers10.length)],
        13: numbers10[Math.floor(Math.random() * numbers10.length)],
        14: numbers10[Math.floor(Math.random() * numbers10.length)],
        15: numbers10[Math.floor(Math.random() * numbers10.length)],
      };
      dispatch(setSecondMultiplier(updateSecondMultiplier));

      return () => {};
    }, []),
  );

  useFocusEffect(
    React.useCallback(() => {
      const selectedNumbersForTestArr = [];
      numbers10.map(item => {
        numbersForTestArr[item] === true &&
          selectedNumbersForTestArr.push(item);
        return item;
      });
      selectedNumbersForTestArr.length > 0
        ? setSomeNumberIsSelect(true)
        : setSomeNumberIsSelect(false);
      return () => {};
    }, [numbersForTestArr]),
  );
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
          <View style={styles.currentNumber}>
            <Text style={styles.title}>Выберите числа для теста</Text>
          </View>
          <View style={styles.buttonsBlock}>
            <View style={styles.buttonsBlockRow}>
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('1');
                }}
                title={'1'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('2');
                }}
                title={'2'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('3');
                }}
                title={'3'}
              />
            </View>
            <View style={styles.buttonsBlockRow}>
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('4');
                }}
                title={'4'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('5');
                }}
                title={'5'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('6');
                }}
                title={'6'}
              />
            </View>
            <View style={styles.buttonsBlockRow}>
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('7');
                }}
                title={'7'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('8');
                }}
                title={'8'}
              />
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('9');
                }}
                title={'9'}
              />
            </View>
            <View style={styles.buttonsBlockRow}>
              <NumberForTestButton
                onPress={() => {
                  onSelectNumberForTets('10');
                }}
                title={'10'}
              />
            </View>
          </View>
          <View style={styles.startButtonWrapper}>
            <StartButton
              onPress={onPressStartTest}
              icon={'start'}
              title={'Начать тренировку'}
              disabled={someNumberIsSelect ? false : true}
            />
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
  buttonsBlockRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: Dimensions.get('window').width * 0.9,
  },
  buttonsBlock: {
    height: Dimensions.get('window').height * 0.55,
    width: Dimensions.get('window').width,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  currentNumber: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20,
  },
  contentContainer: {
    paddingTop: 40,
    paddingBottom: 20,
    flexDirection: 'column',
    alignItems: 'center',
  },
  scrollView: {
    paddingHorizontal: 20,
  },
  startButtonWrapper: {
    marginBottom: 20,
  },
});
