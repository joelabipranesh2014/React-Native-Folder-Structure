import React, { useState } from 'react';
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, Image, } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

// Image Imports


import { back } from '../../Assets/Images/back';
import { notificationImage } from '../../Assets/Images/notification';
import { TotalImage } from '../../Assets/Images/Total';
import { CheckIn } from '../../Assets/Images/CheckIn';
import { pending } from '../../Assets/Images/pending';
import { trainImage } from '../../Assets/Images/Frame';
import { downArrow } from '../../Assets/Images/dropdown';
import { upArrow } from '../../Assets/Images/upArrow';
import { BoardIn } from '../../Assets/Images/BoardIn';
// Colors
import { backgroundColor, black, border_Color, green, red, title_Color, white, yellow } from '../../Assets/Colors/Colors';

//Fonts
import { Fonts } from '../../Assets/Fonts/Fonts';

//Language
import { language } from '../../Constants/Language/en';

const Passenger_CheckIn = ({ route }) => {
    const navigation = useNavigation();
    const { train } = route.params;

    const [selectedTrain, setSelectedTrain] = useState(train);
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [dropdownselectedTrain, setdropdownSelectedTrain] = useState(null);

    // Array of train objects
    const trains = [
        { id: 1, name: 'Train N3 - Express' },
        { id: 2, name: 'Train N2 - Inter-County' },
        { id: 3, name: 'Train N4 - Express' },
        { id: 4, name: 'Train N1 - Inter-County' },
    ];

    const handleSelect = (train) => {
        setdropdownSelectedTrain(train);
        setDropdownVisible(false);
    };

    const handleNextPage = () => {
        navigation.navigate('Scan_Qr_Screen');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const getTrainStatus = (train) => {
        const statusColor =
            train.trainStatus === 'delay'
                ? red
                : train.trainStatus === 'On Time'
                    ? green
                    : train.trainStatus === 'Departed'
                        ? red
                        : black;

        const statusText =
            train.trainStatus === 'delay'
                ? `${train.delayMinutes} ${train.trainStatus}`
                : train.trainStatus || language.Unknown;

        return (
            <Text style={[styles.trainStatus, { color: statusColor }]}>{statusText}</Text>
        );
    };

    const getStatusBackgroundColor = (status) =>
        status === 'Yet To Arrive'
            ? yellow
            : status === 'Arrived'
                ? green
                : status === 'Departed'
                    ? red
                    : white;

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={white} barStyle="dark-content" />

            {/* Top Bar */}
            <View style={styles.topBar}>
                <TouchableOpacity onPress={handleBack} activeOpacity={0.5}>
                    <SvgXml xml={back} width="30" height="30" />
                </TouchableOpacity>
                <Text style={styles.title}>{language.Passenger_CheckIn}</Text>
                <View style={styles.iconsContainer}>
                    <TouchableOpacity activeOpacity={0.5}>
                        <SvgXml xml={notificationImage} style={styles.icon} width="30" height="30" />
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={0.5}>
                        <Image
                            source={require('../../Assets/Images/profile.png')}
                            style={styles.profileImage}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView
                contentContainerStyle={styles.scrollViewContent}
                showsVerticalScrollIndicator={false}
            >



                {/* Train Dropdown */}


                <View style={styles.dropdownContainer}>
                    {/* Dropdown Button */}
                    <TouchableOpacity
                        style={styles.dropdownButton}
                        onPress={() => setDropdownVisible(!dropdownVisible)}
                        activeOpacity={1}
                    >
                        <View style={styles.dropdownButtonContent}>
                            <Text style={styles.dropdownButtonText}>
                                {dropdownselectedTrain ? dropdownselectedTrain.name : 'Train N3 - Express'}
                            </Text>
                            <SvgXml
                                xml={dropdownVisible ? upArrow : downArrow}
                                width="18"
                                height="18"
                                style={styles.dropdownImage}
                            />
                        </View>
                    </TouchableOpacity>


                    {/* Dropdown List */}
                    {dropdownVisible && (
                        <View style={styles.dropdown}>
                            {trains.map((train) => (
                                <TouchableOpacity
                                    key={train.id}
                                    style={styles.dropdownItem}
                                    onPress={() => handleSelect(train)}
                                    activeOpacity={0.5}

                                >
                                    <Text style={styles.dropdownItemText}>{train.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>


                {/* Scheduled Details */}
                <View style={styles.card}>
                    <Text style={styles.CardText}>{language.Scheduled_trains}</Text>


                    <View style={styles.trainDetailsCard}>
                        {/* Top Section */}
                        <View style={styles.topSection}>
                            <Text style={styles.trainName}>{train.trainName}</Text>
                            {getTrainStatus(train)}
                        </View>
                        {/* Train Details Section */}
                        <View style={styles.trainDetails}>
                            {/* Left Details */}
                            <View style={styles.leftDetails}>
                                <SvgXml xml={trainImage} width="30" height="30" style={styles.trainImage} />
                                <View style={styles.leftTextContainer}>
                                    <Text style={styles.trainType}>{train.trainType}</Text>
                                    <Text style={styles.dateText}>{train.date}</Text>
                                </View>
                            </View>
                            {/* Right Details */}
                            <View style={styles.rightDetails}>
                                <View style={styles.columnContainer}>
                                    <Text style={styles.timeLabel}>{language.Scheduled}</Text>
                                    <Text style={styles.timeValue}>{train.scheduled}</Text>
                                </View>
                                <View style={styles.columnContainer}>
                                    <Text style={styles.timeLabel}>{language.Expected}</Text>
                                    <Text style={styles.timeValue}>{train.expected}</Text>
                                </View>
                            </View>
                        </View>
                        {/* Station Details Section */}
                        <View style={styles.stationDetails}>
                            <View style={styles.leftStation}>
                                <View style={styles.lineConnector}>
                                    <View style={styles.circle} />
                                    <View style={styles.verticalLine} />
                                    <View style={styles.circle} />
                                </View>
                                <View style={styles.stationTextContainer}>
                                    <Text style={[styles.stationText, { marginTop: -5 }]}>{train.stationStart}</Text>
                                    <Text style={[styles.stationText, { marginBottom: -4 }]}>{train.stationEnd}</Text>
                                </View>
                            </View>
                            <View style={styles.rightStation}>
                                <Text style={styles.platformText}>{train.platform}</Text>
                                <Text
                                    style={[
                                        styles.statusText,
                                        { backgroundColor: getStatusBackgroundColor(train.status) },
                                    ]}
                                >
                                    {train.status}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>





                {/* Overview Section */}
                <View style={styles.overviewContainer}>
                    <Text style={styles.heading}>{language.Overview}</Text>
                    <Text style={styles.date}>{language.Date}</Text>

                    <View style={styles.threeBoxesContainer}>
                        <View style={styles.box}>
                            <SvgXml xml={TotalImage} width="30" height="30" style={styles.boxImage} />
                            <Text style={styles.boxTitle}>{language.Total}</Text>
                            <Text style={styles.boxValue}>{language[750]}</Text>
                        </View>
                        <View style={styles.box}>

                            <SvgXml xml={CheckIn} width="30" height="30" style={styles.boxImage} />

                            <Text style={styles.boxTitle}>{language.Checked_In}</Text>
                            <Text style={styles.boxValue}>{language[725]}</Text>
                        </View>
                        <View style={styles.box}>
                            <SvgXml xml={pending} width="30" height="30" style={styles.boxImage} />

                            <Text style={styles.boxTitle}>{language.Pending}</Text>
                            <Text style={styles.boxValue}>{language[25]}</Text>
                        </View>
                    </View>
                </View>


                {/* Check-In and Boarding Boxes */}

                <View style={styles.actionContainer}>
                    {/* Check-In and Boarding Section */}
                    <View style={styles.actionRow}>
                        {/* Check-In Column */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <SvgXml xml={CheckIn} width="40" height="40" style={styles.image} />
                            <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', marginLeft: 12 }}>
                                <Text style={styles.checkInTitle}>{language.Check_In}</Text>
                                <Text style={styles.checkInStatus}>{selectedTrain.checkInStatus}</Text>
                            </View>
                        </View>

                        {/* Boarding Column */}
                        <View style={styles.column}>
                            <Text style={styles.actionText1}>{selectedTrain.CheckintimeClosesIn}</Text>
                            <Text style={styles.subText1}>{selectedTrain.CloseinTime}</Text>
                        </View>
                    </View>

                    <View style={styles.actionRow}>
                        {/* Check-In Column */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <SvgXml xml={BoardIn} width="40" height="40" style={styles.image} />
                            <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', marginLeft: 12 }}>
                                <Text style={styles.checkInTitle}>{language.Board_In}</Text>
                                <Text style={styles.checkInStatus}>{selectedTrain.boardInStatus}</Text>
                            </View>
                        </View>

                        {/* Boarding Column */}
                        <View style={styles.column}>
                            <Text style={styles.actionText2}>{selectedTrain.BoardintimeClosesIn}</Text>
                            <Text style={styles.subText2}>{selectedTrain.BoardinTime}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.logoutButton1} activeOpacity={0.5} onPress={handleNextPage}>
                    <Text style={styles.logoutText1}>{language.Scan_Qr_Code}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Passenger_CheckIn;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: backgroundColor,
    },
    scrollViewContent: {
        // paddingHorizontal: 16,
        paddingBottom: '25%',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        height: '7%',
        paddingHorizontal: '5%',
        width: '100%',
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        color: '#762930',
        fontWeight: '600',
    },
    iconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginHorizontal: 10,
        resizeMode: 'contain',
    },
    profileImage: {
        width: 30,
        height: 30,
    },
    dropdownContainer: {
        marginHorizontal: 20,
        marginVertical: 10,
        top: 8,
        zIndex: 1, // Ensures the dropdown container is above other content
    },
    dropdownButton: {
        padding: 12,
        backgroundColor: white,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: border_Color,
    },
    dropdownButtonContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropdownButtonText: {
        fontSize: 16,
        color: title_Color,
        fontWeight: '600',
        flex: 1,
    },
    dropdownImage: {
        // marginLeft: 8,
        right: 5,
    },
    dropdown: {
        position: 'absolute',
        top: 50,
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#ccc',
        zIndex: 3,

    },

    dropdownItem: {
        padding: 12,

    },
    dropdownItemText: {
        fontSize: 16,
        color: title_Color,
        fontWeight: '600',

    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: '5%',
        marginVertical: '3%',
        marginLeft: '5%',
        marginRight: '5%',
    },
    CardText: {
        color: '#3F3F3F',
        // fontFamily: Fonts.Roboto_Regular,
        fontWeight: '600',
        fontSize: 16,
        marginBottom: 5,
    },

    trainDetailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        // padding: '5%',
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginTop: '1%',
        borderColor: '#E5E7E8',
        borderWidth: 1,
        width: '100%',
        // height: '54%',
    },

    topSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    trainName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#762930',
    },
    trainStatus: {
        fontSize: 11,
        fontFamily: Fonts.Roboto_Italic
    },
    trainDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    leftDetails: {
        flexDirection: 'row',
        aligntrains: 'center',
        flex: 1,
    },
    trainImage: {
        marginRight: 8,
    },
    leftTextContainer: {
        flexDirection: 'column',
    },
    trainType: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#3F3F3F',

    },
    dateText: {
        fontSize: 12,
        color: '#989899',
        fontFamily: Fonts.Roboto_Regular,
    },
    rightDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flex: 1,
    },
    columnContainer: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        // marginHorizontal: 8,
    },
    timeLabel: {
        fontSize: 12,
        color: '#989899',
        marginBottom: 4,
        fontFamily: Fonts.Roboto_Regular,
    },
    timeValue: {
        fontSize: 14,
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,

    },
    stationDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // alignItems: 'center',
        marginTop: 15,

    },
    leftStation: {
        flexDirection: 'row',
        // aligntrains: 'center',
        // justifyContent: 'center',\\
    },
    lineConnector: {
        flexDirection: 'column',
        aligntrains: 'center',
        marginRight: 8, // Space between the connector and text
    },
    circle: {
        width: 10,
        height: 10,
        borderRadius: 10,
        backgroundColor: white,
        borderWidth: 1,
        borderColor: "#D4D4D8"
        // backgroundColor: '#D4D4D8',
    },
    verticalLine: {
        width: 1,
        height: 35,
        backgroundColor: '#D4D4D8',
        left: 4,
    },
    stationTextContainer: {
        flexDirection: 'column',
        // alignItems: 'center',
        justifyContent: 'space-between',
        // backgroundColor: 'red',a
    },
    stationText: {
        fontSize: 16,
        // marginBottom: '25%', // Space between the two station names
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,
        // bottom: 1
    },
    rightStation: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    platformText: {
        fontSize: 12,
        // marginBottom: '30%',
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,

    },
    statusText: {
        fontSize: 12,
        color: 'white',
        // fontWeight: 'bold',
        paddingHorizontal: 5,
        borderRadius: 15,
        fontFamily: Fonts.Roboto_Regular,
    },
    overviewContainer: {
        // marginVertical: 20,
        // paddingHorizontal: 10,
        backgroundColor: white,
        paddingHorizontal: 20,
        marginHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 10,
        marginBottom: 10,
    },
    heading: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#3F3F3F',
        fontWeight: '600',
    },
    date: {
        fontSize: 12,
        color: '#676767',
        marginBottom: 15,
    },
    threeBoxesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    box: {
        alignItems: 'center', // Center items horizontally
        justifyContent: 'center', // Center items vertically
        width: '30%',
        padding: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: border_Color,
        borderRadius: 5,
    },
    boxImage: {
        width: 50,
        height: 50,
        marginBottom: 10,
        resizeMode: 'contain',
    },
    boxTitle: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
        textAlign: 'center', // Ensure text is centered
    },
    boxValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center', // Ensure the number is centered
    },
    actionContainer: {
        paddingHorizontal: 10,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', // Ensure items are vertically aligned
        padding: 15,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        marginHorizontal: '3%',
        marginBottom: 10,

    },
    column: {
        flexDirection: 'column',
        alignItems: 'flex-end',
    },
    iconTextRow: {
        flexDirection: 'row',
        alignItems: 'center', // Align icon and text horizontally
        marginBottom: 5,
    },
    icon: {
        marginRight: 10, // Space between the icon and text
    },
    actionText1: {
        fontSize: 12,
        color: '#2F2F2F',
    },
    subText1: {
        fontSize: 18,
        color: '#FF3B30',
        fontWeight: '600',

    },
    actionText2: {
        fontSize: 12,
        color: '#2F2F2F',
    },
    subText2: {
        fontSize: 18,
        color: '#34C759',
        fontWeight: '600',
    },
    checkInTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#3F3F3F',
    },
    checkInStatus: {
        fontSize: 12,
        color: '#676767',
        marginTop: 5,
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: 'center',
        backgroundColor: white,
        paddingVertical: 12,
    },
    logoutButton1: {
        width: '90%', // Adjust width as needed
        padding: 15,
        backgroundColor: '#F15D22',
        borderRadius: 25,
        alignItems: 'center',
        // marginTop: 10,
    },
    logoutText1: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },





});
