
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, ActivityIndicator, StatusBar, } from 'react-native';

// local storage
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOGIN_DATA } from '../../Constants/LocalStorage/AsyncKeys';

// Images
import { home } from '../../Assets/Images/madaraka_express_logo';
import { SvgXml } from 'react-native-svg';

// Fonts
import { Fonts } from '../../Assets/Fonts/Fonts';

// Language
import { language } from '../../Constants/Language/en';
import { white } from '../../Assets/Colors/Colors';

const LoginScreen = ({ navigation }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validatePassword = (password) => /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    const handleEmailChange = (value) => {
        setEmail(value);
        if (isSubmitted) {
            setEmailError(
                !value.trim()
                    ? language.Enter_Email
                    : !validateEmail(value)
                        ? language.Invalid_email_address
                        : ''
            );
        }
    };

    const handlePasswordChange = (value) => {
        setPassword(value);
        if (isSubmitted) {
            setPasswordError(
                !value.trim()
                    ? language.Enter_password
                    : !validatePassword(value)
                        ? language.Invalid_password
                        : ''
            );
        }
    };

    const handleSignIn = async () => {
        setIsSubmitted(true);
        let isValid = true;

        if (!email.trim() || !validateEmail(email)) {
            setEmailError(
                !email.trim() ? language.Enter_Email : language.Invalid_email_address
            );
            isValid = false;
        } else {
            setEmailError('');
        }

        if (!password.trim() || !validatePassword(password)) {
            setPasswordError(
                !password.trim() ? language.Enter_password : language.Invalid_password
            );
            isValid = false;
        } else {
            setPasswordError('');
        }

        if (isValid) {
            setIsLoading(true);
            try {
                const response = await ApiCall(email, password);
                if (response.success) {
                    await AsyncStorage.setItem(LOGIN_DATA, email);
                    await AsyncStorage.setItem(LOGIN_DATA, password);
                    navigation.navigate('Home');
                    setEmail('');
                    setPassword('');
                } else {
                    console.log('Invalid Credentials')
                }
            } catch (error) {
                console.error('Failed to Save Email and password', error);
            } finally {
                setIsLoading(false);
            }
        }
    };


    const ApiCall = () => {
        return Promise.resolve({ success: true });
    };

    return (

        <ImageBackground
            source={require('../../Assets/Images/img.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <StatusBar backgroundColor={white} barStyle="dark-content" />
            <View style={styles.whiteBox}>
                <SvgXml xml={home} height="60" width="60" />
                <Text style={styles.signInText}>Sign In</Text>
                <Text style={styles.description}>
                    {language.Enter_email_password_text}
                </Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>{language.email}</Text>
                    <TextInput
                        placeholder="Enter your email"
                        placeholderTextColor="lightgrey"
                        style={[styles.input, emailError ? styles.errorBorder : null]}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={handleEmailChange}
                    />
                    {isSubmitted && emailError ? (
                        <Text style={styles.errorText}>{emailError}</Text>
                    ) : null}
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>{language.password}</Text>
                    <TextInput
                        placeholder="Enter your password"
                        placeholderTextColor="lightgrey"
                        style={[styles.input, passwordError ? styles.errorBorder : null]}
                        secureTextEntry
                        value={password}
                        onChangeText={handlePasswordChange}
                    />
                    {isSubmitted && passwordError ? (
                        <Text style={styles.errorText}>{passwordError}</Text>
                    ) : null}
                </View>

                <TouchableOpacity
                    activeOpacity={0.5}
                    style={[styles.button, isLoading && styles.disabledButton]}
                    onPress={handleSignIn}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>{language.signIn}</Text>
                    )}
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    whiteBox: {
        backgroundColor: '#FFFFFF',
        width: '85%',
        padding: '5%',
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    logo: {
        width: '30%',
        marginBottom: '5%',
    },
    signInText: {
        fontSize: 20,
        fontWeight: '300',
        color: '#2F2F2F',
        marginBottom: '2%',
        fontWeight: '300',
        fontFamily: Fonts.Inter,
    },
    description: {
        fontSize: 14,
        color: '#676767',
        textAlign: 'center',
        marginBottom: '5%',
        fontFamily: Fonts.Inter,
        fontWeight: '400',
    },
    inputContainer: {
        width: '100%',
        marginBottom: '5%',
    },
    label: {
        fontSize: 14,
        color: '#676767',
        marginBottom: '2%',
        fontFamily: Fonts.Inter,
    },
    input: {
        width: '100%',
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        paddingHorizontal: '3%',
        backgroundColor: '#f9f9f9',
        color: '#2F2F2F',
        fontFamily: Fonts.Inter,
    },
    errorBorder: {
        borderColor: 'red'
    },
    errorText: {
        color: 'red',
        fontSize: 14,
        marginTop: 5,
        fontFamily: Fonts.Inter,
    },
    button: {
        backgroundColor: '#F15D22',
        paddingVertical: '3%',
        paddingHorizontal: '5%',
        borderRadius: 18,
        width: '50%',
        alignItems: 'center',
        marginTop: '5%',
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        fontFamily: Fonts.Inter,
        fontWeight: '500',
    },
});

export default LoginScreen;
