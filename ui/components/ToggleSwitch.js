import React from 'react'
import { StyleSheet, View } from 'react-native';
import { Switch } from 'react-native-switch';

export const ToggleSwitch = props => {
  const { value, toggleSwitch } = props;
  return (
   <View style={styles.container}>
      <Switch
        value={value}
        onValueChange={toggleSwitch}
        circleSize={30}
        barHeight={30}
        circleBorderWidth={1}
        backgroundActive={'pink'}
        backgroundInactive={'gray'}
        circleActiveColor={'white'}
        circleInActiveColor={'white'}
        renderActiveText={false}
        renderInActiveText={false}       
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight:10,
    marginLeft:10,
  }
});
