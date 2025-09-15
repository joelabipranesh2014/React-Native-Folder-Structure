import React, { useEffect } from 'react';
import { View, ImageBackground, Image, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';
import { home } from '../../Assets/Images/madaraka_express_logo'

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {


    setTimeout(() => {
      navigation.replace('Login');
    }, 2000);
  }, [
    navigation
  ]);

  return (
    <ImageBackground source={require('../../Assets/Images/img.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <View style={styles.LogoContainer}>
          <SvgXml xml={home} />
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

  },
  LogoContainer: {
    backgroundColor: 'white',
    width: '30%',
  },
  logo: {
    width: '50%',
    height: '20%',
    resizeMode: 'contain',
  },
});

export default SplashScreen;
