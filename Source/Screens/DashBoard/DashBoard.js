import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Modal, StatusBar, Image, FlatList, TouchableWithoutFeedback } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';


// Images
import { home } from '../../Assets/Images/madaraka_express_logo';
import { notificationImage } from '../../Assets/Images/notification';
import { searchImage } from '../../Assets/Images/search';
import { locationImage } from '../../Assets/Images/location_3_line';
import { closeButton } from '../../Assets/Images/close_line';
import { trainImage } from '../../Assets/Images/Frame';
import { CheckIn } from '../../Assets/Images/CheckIn';
import { BoardIn } from '../../Assets/Images/BoardIn';
import { downArrow } from '../../Assets/Images/dropdown';
import { upArrow } from '../../Assets/Images/upArrow';



// Colors
import { backgroundColor, black, button_Color, button_Disable_Color, green, red, title_Color, white, yellow } from '../../Assets/Colors/Colors';
import { placeholder } from '../../Assets/Colors/Colors';

// Fonts
import { Fonts } from '../../Assets/Fonts/Fonts';

// Language
import { language } from '../../Constants/Language/en';

const DashBoard = () => {
    const navigation = useNavigation();
    const [profileModalVisible, setProfileModalVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedTrain, setSelectedTrain] = useState(null);
    const [isExtendModalVisible, setExtendModalVisible] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState('');
    const [reason, setReason] = useState('');

    const toggleModal = () => {
        setExtendModalVisible(!isExtendModalVisible);
    };
    const handleSelectOption = (value) => {
        setSelectedDuration(value);
        setShowDropdown(false);
    };
    const handleCloseModal = () => {
        setSelectedDuration('');
        setReason('');
        setShowDropdown(false);
        toggleModal();
    };

    const handleOutsidePress = () => {
        // setExtendModalVisible(false)
        if (showDropdown) {
            setShowDropdown(false);
        }
    };

    const durationOptions = [
        '15 minutes',
        '30 minutes',
        '45 minutes',
        '1 hour',
        '2 hours',
    ];


    const trainData = [
        {
            id: '1',
            trainName: 'Train N4',
            trainStatus: 'delay',
            delayMinutes: '45 min',
            trainType: 'Express',
            date: '14, Aug 2024',
            scheduled: '13:00',
            expected: '13:45',
            stationStart: 'Nairobi Terminus',
            stationEnd: 'Mombasa Terminus',
            platform: 'Platform 2',
            status: 'Yet To Arrive',
            checkInStatus: 'Open',
            boardInStatus: 'Yet to Open',
            checkInstatus1: 'Check-In Closed',
            boardInStatus1: 'Closes-In',
            CheckintimeClosesIn: 'Closes In',
            BoardintimeClosesIn: 'Opens In',
            CloseinTime: '00:04:45',
            BoardinTime: '00:29:45',

        },
        {
            id: '2',
            trainName: 'Train N7',
            trainStatus: 'delay',
            delayMinutes: '1 Hour',
            trainType: 'Superfast',
            date: '15, Aug 2024',
            scheduled: '10:00',
            expected: '11:00',
            stationStart: 'Mombasa Terminus',
            stationEnd: 'Nairobi Terminus',
            platform: 'Platform 1',
            status: 'Arrived',
            checkInStatus: 'Closed',
            boardInStatus: 'Open',
            checkInstatus1: 'Check-In Closed',
            boardInStatus1: 'Closes-In',

        },
        {
            id: '3',
            trainName: 'Train N7',
            trainStatus: 'Departed',
            trainType: 'Superfast',
            date: '15, Aug 2024',
            scheduled: '10:00',
            expected: '10:00',
            stationStart: 'Mombasa Terminus',
            stationEnd: 'Nairobi Terminus',
            platform: 'Platform 1',
            status: 'Departed',
            checkInStatus: 'Chech-In Closed',
            boardInStatus: 'Board-In Closed',
            checkInstatus1: 'Check-In Closed',
            boardInStatus1: 'Board-In Closed',
        },
    ];

    const renderTrainCard = ({ item }) => {
        const getTrainStatus = (item) => {
            const statusColor =
                item.trainStatus === 'delay'
                    ? red
                    : item.trainStatus === 'On Time'
                        ? green
                        : item.trainStatus === 'Departed'
                            ? red
                            : black;

            const statusText =
                item.trainStatus === 'delay'
                    ? `${item.delayMinutes} ${item.trainStatus}`
                    : item.trainStatus || language.Unknown;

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
            <TouchableOpacity
                activeOpacity={0.5}
                onPress={() => {
                    setSelectedTrain(item);
                    setModalVisible(true);
                }}
            >
                <View style={styles.trainDetailsCard}>
                    {/* Top Section */}
                    <View style={styles.topSection}>
                        <Text style={styles.trainName}>{item.trainName}</Text>
                        {getTrainStatus(item)}
                    </View>
                    {/* Train Details Section */}
                    <View style={styles.trainDetails}>
                        {/* Left Details */}
                        <View style={styles.leftDetails}>
                            <SvgXml xml={trainImage} width="30" height="30" style={styles.trainImage} />
                            <View style={styles.leftTextContainer}>
                                <Text style={styles.trainType}>{item.trainType}</Text>
                                <Text style={styles.dateText}>{item.date}</Text>
                            </View>
                        </View>
                        {/* Right Details */}
                        <View style={styles.rightDetails}>
                            <View style={styles.columnContainer}>
                                <Text style={styles.timeLabel}>{language.Scheduled}</Text>
                                <Text style={styles.timeValue}>{item.scheduled}</Text>
                            </View>
                            <View style={styles.columnContainer}>
                                <Text style={styles.timeLabel}>{language.Expected}</Text>
                                <Text style={styles.timeValue}>{item.expected}</Text>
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
                                <Text style={styles.stationText}>{item.stationStart}</Text>
                                <Text style={styles.stationText}>{item.stationEnd}</Text>
                            </View>
                        </View>
                        <View style={styles.rightStation}>
                            <Text style={styles.platformText}>{item.platform}</Text>
                            <Text
                                style={[
                                    styles.statusText,
                                    { backgroundColor: getStatusBackgroundColor(item.status) },
                                ]}
                            >
                                {item.status}
                            </Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const handleCheckIn = () => {
        navigation.navigate('CheckinScreen', { train: selectedTrain });
    };



    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={white} barStyle="dark-content" />

            {/* Top Bar */}
            <View style={styles.topBar}>
                <SvgXml xml={home} width="80" height="40" />
                <Text style={styles.title}>{language.DashBoard}</Text>
                <View style={styles.iconsContainer}>
                    <TouchableOpacity activeOpacity={0.5}>
                        <SvgXml xml={notificationImage} style={styles.icon} width="30" height="30" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.5}
                        onPress={() => setProfileModalVisible(true)}
                    >
                        <Image
                            source={require('../../Assets/Images/profile.png')}
                            style={styles.profileImage}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Greeting and Input */}
            <View style={styles.contentContainer}>
                <Text style={styles.greeting}>{language.Name_of_User}</Text>
                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Search Trains"
                        placeholderTextColor={placeholder}
                    />
                    <SvgXml xml={searchImage} width="23" height="30" />
                </View>
            </View>

            {/* Card Section */}
            <View style={styles.card}>
                <Text style={styles.CardText}>{language.Scheduled_trains}</Text>
                <View style={styles.LocationContainer}>
                    <SvgXml xml={locationImage} width="23" height="30" />
                    <Text style={styles.LoactionText}>{language.Location_status}</Text>
                </View>

                <FlatList
                    data={trainData}
                    renderItem={renderTrainCard}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                />
            </View>

            {/* {Profile display modal} */}
            <Modal
                visible={profileModalVisible}
                transparent={true}
                animationType='fade'
                onRequestClose={() => setProfileModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setProfileModalVisible(false)}>
                    <View style={styles.modalOverlay1}>
                        <View style={styles.modalContainer1}>
                            <View style={styles.modalHeader1}>
                                <Text style={styles.modalTitle1}>{language.My_Profile}</Text>
                                <TouchableOpacity activeOpacity={0.5} onPress={() => setProfileModalVisible(false)}>
                                    <SvgXml xml={closeButton} width="23" height="30" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.profileContent1}>
                                <Image source={require('../../Assets/Images/ModalProfile.png')} style={styles.profileImageLarge1} />
                                <View>
                                    <Text style={styles.userName1}>{language.User_name}</Text>
                                    <Text style={styles.userRole1}>{language.User_Role}</Text>
                                </View>
                            </View>

                            <View style={styles.userDetailsContainer1}>
                                <Text style={styles.Name1}>{language.Name} </Text>
                                <Text style={styles.UserName1}> {language.User_name}</Text>
                            </View>
                            <View style={styles.userDetailsContainer1}>
                                <Text style={styles.Name1}>{language.email} </Text>
                                <Text style={styles.UserName1}>{language.User_Email} </Text>
                            </View>
                            <View style={styles.userDetailsContainer1}>
                                <Text style={styles.Name1}>{language.Phone} </Text>
                                <Text style={styles.UserName1}> {language.Phone_Number}</Text>
                            </View>
                            <View style={styles.userDetailsContainer1}>
                                <Text style={styles.Name1}>{language.Department}   </Text>
                                <Text style={styles.UserName1}>{language.Department_} </Text>
                            </View>
                            <View style={styles.userDetailsContainer1}>
                                <Text style={styles.Name1}>{language.Role} </Text>
                                <Text style={styles.UserName1}>{language.Role_} </Text>
                            </View>
                            <TouchableOpacity style={styles.logoutButton1} activeOpacity={0.5}  >
                                <Text style={styles.logoutText1}>{language.Logout}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>



            {/* {checkin and boardin  display modal} */}
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType='fade'
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.bottomSheetContainer}>
                            {/* Close Button */}
                            {/* <TouchableOpacity
                                style={styles.closeButton}
                                onPress={() => setModalVisible(false)}
                                activeOpacity={0.5}
                            >
                                <SvgXml xml={closeButton} width="23" height="30" />
                            </TouchableOpacity> */}
                            {selectedTrain && (
                                <View style={styles.modalContent}>
                                    {/* Top Section */}
                                    <View style={styles.modalTopRow}>
                                        <View style={styles.modalLeftColumn}>
                                            <Text style={styles.modalTrainName}>
                                                {selectedTrain.trainName}
                                            </Text>
                                            <View style={styles.locationRow}>
                                                <SvgXml xml={locationImage} width="20" height="20" />
                                                <Text style={styles.locationText}>
                                                    {language.Location_status}
                                                </Text>
                                            </View>
                                        </View>
                                        <Text
                                            style={[
                                                styles.modalTrainStatus,
                                                {
                                                    backgroundColor:
                                                        selectedTrain.trainStatus === 'delay'
                                                            ? yellow
                                                            : selectedTrain.trainStatus === 'On Time'
                                                                ? green
                                                                : red,
                                                },
                                            ]}
                                        >
                                            {selectedTrain.status}
                                        </Text>
                                    </View>

                                    {/* Card Section */}
                                    <View style={styles.cardContainer}>
                                        {/* Left Container */}
                                        <View style={styles.cardLeftContainer}>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                                <SvgXml xml={CheckIn} width="40" height="40" style={styles.image} />
                                                <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginLeft: 12 }}>
                                                    <Text style={styles.checkInTitle}>{language.Check_In}</Text>
                                                    <Text style={styles.checkInStatus}>{selectedTrain.checkInStatus}</Text>
                                                </View>
                                            </View>
                                            <View style={styles.cardTextContainer}>
                                                <View style={styles.timeContainer}>
                                                    <Text
                                                        style={[
                                                            styles.closesInText,
                                                            {
                                                                backgroundColor:
                                                                    selectedTrain.status === 'Arrived' || selectedTrain.status === 'Departed'
                                                                        ? red
                                                                        : white,
                                                                color:
                                                                    selectedTrain.status === 'Arrived' || selectedTrain.status === 'Departed'
                                                                        ? white
                                                                        : black
                                                            },
                                                        ]}
                                                    >
                                                        {selectedTrain.checkInstatus1}
                                                        {/* Closes-In */}
                                                    </Text>

                                                    {selectedTrain.status !== 'Departed' && (
                                                        selectedTrain.status === 'Arrived' ? (
                                                            <TouchableOpacity
                                                                activeOpacity={0.5}
                                                                onPress={toggleModal}

                                                            >
                                                                <Text style={[styles.extendCheckInText, { color: placeholder, top: 4, }]}>
                                                                    {language.Extend_check_in}
                                                                </Text>
                                                            </TouchableOpacity>
                                                        ) : (
                                                            <Text
                                                                style={[
                                                                    styles.closesInTime,
                                                                    {
                                                                        color: selectedTrain.status === 'Yet To Arrive' ? red : black,
                                                                    },
                                                                ]}
                                                            >
                                                                {language.Time}
                                                            </Text>
                                                        )
                                                    )}

                                                </View>


                                            </View>
                                        </View>

                                        <View style={styles.separatorLine} />

                                        {/* Right Container */}
                                        <View style={styles.cardRightContainer}>
                                            <View >
                                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                                    <SvgXml xml={BoardIn} width="40" height="40" style={styles.image} />
                                                    <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginLeft: 12 }}>
                                                        <Text style={styles.checkInTitle}>{language.Board_In}</Text>
                                                        <Text style={styles.checkInStatus}>{selectedTrain.boardInStatus}</Text>
                                                    </View>

                                                </View>

                                                <View style={styles.cardTextContainer}>
                                                    <View style={styles.timeContainer}>
                                                        <Text
                                                            style={[
                                                                styles.closesInText,
                                                                {
                                                                    backgroundColor:
                                                                        selectedTrain.status === 'Departed'
                                                                            ? red
                                                                            : white,
                                                                    color:
                                                                        selectedTrain.status === 'Departed'
                                                                            ? white
                                                                            : black,
                                                                },
                                                            ]}
                                                        >
                                                            {selectedTrain.boardInStatus1}
                                                        </Text>

                                                        {selectedTrain.status !== 'Departed' && (
                                                            <Text
                                                                style={[
                                                                    styles.closesInTime,
                                                                    {
                                                                        color: selectedTrain.status === 'Yet To Arrive' ? green : black,
                                                                    },
                                                                ]}
                                                            >
                                                                {language.Time}
                                                            </Text>
                                                        )}
                                                    </View>

                                                </View>


                                            </View>
                                        </View>
                                    </View>



                                    {/* Buttons Section */}
                                    <View style={styles.buttonContainer}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                handleCheckIn();
                                                setModalVisible(false);
                                            }}
                                            style={[
                                                styles.actionButton,
                                                {
                                                    backgroundColor:
                                                        selectedTrain.status === 'Yet To Arrive' ? button_Color : button_Disable_Color,
                                                },
                                            ]}
                                            disabled={selectedTrain.status !== 'Yet To Arrive'}
                                            activeOpacity={0.5}
                                        >
                                            <Text
                                                style={[
                                                    styles.buttonText,
                                                    {
                                                        color:
                                                            selectedTrain.status === 'Yet To Arrive' ? white : white,
                                                    },
                                                ]}
                                            >
                                                {language.Check_In}
                                            </Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[
                                                styles.actionButton,
                                                {
                                                    backgroundColor:
                                                        selectedTrain.status === 'Arrived'
                                                            ? button_Color
                                                            : button_Disable_Color,
                                                },
                                            ]}
                                            disabled={selectedTrain.status !== 'Arrived'}
                                            activeOpacity={0.5}
                                        >
                                            <Text
                                                style={[
                                                    styles.buttonText,
                                                    {
                                                        color:
                                                            selectedTrain.status === 'Arrived'
                                                                ? white
                                                                : white,
                                                    },
                                                ]}
                                            >
                                                {language.Board_In}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )}
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

            {/* {Exptend CheckIn timing modal} */}

            <Modal
                transparent={true}
                visible={isExtendModalVisible}
                animationType='fade'
                onRequestClose={toggleModal}
            >
                <TouchableWithoutFeedback onPress={handleOutsidePress}>
                    <View style={styles.extendmodalOverlay}>
                        <View style={styles.extendmodalContainer}>
                            {/* Title and Close Button */}
                            <View style={styles.extendmodalHeader}>
                                <Text style={styles.extendmodalTitle}>{language.Extend_Time}</Text>
                                <TouchableOpacity onPress={handleCloseModal} activeOpacity={0.5}>

                                    <SvgXml xml={closeButton} width="20" height="20" style={styles.extendcloseButton} />

                                </TouchableOpacity>

                            </View>

                            {/* Dropdown */}
                            <Text style={styles.extendlabel}>{language.Extend_Duration}</Text>
                            <TouchableOpacity
                                style={styles.extenddropdown}
                                onPress={() => setShowDropdown(!showDropdown)}
                                activeOpacity={0.5}
                            >
                                <View style={styles.dropdownContent}>
                                    <Text style={{ color: selectedDuration ? 'black' : 'gray' }}>
                                        {selectedDuration || 'Select Duration'}
                                    </Text>
                                    <SvgXml
                                        xml={showDropdown ? upArrow : downArrow}
                                        width="18"
                                        height="18"
                                        style={styles.dropdownImage}
                                    />
                                </View>
                            </TouchableOpacity>


                            {/* Dropdown Overlay */}
                            {showDropdown && (
                                <View style={styles.dropdownOverlay}>
                                    {durationOptions.map((option, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.dropdownOption}
                                            onPress={() => handleSelectOption(option)}
                                            activeOpacity={0.5}
                                        >
                                            <Text style={styles.dropdownOptionText}>{option}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                            {/* Input Field */}
                            <Text style={styles.extendlabel}>{language.Reason}</Text>
                            <TextInput
                                style={styles.extendinput}
                                placeholder={language.Enter_reason}
                                value={reason}
                                onChangeText={(value) => setReason(value)}
                                placeholderTextColor='grey'
                            />

                            {/* Buttons */}
                            <TouchableOpacity style={styles.extendButton} activeOpacity={0.5}>
                                <Text style={styles.extendButtonText}>{language.Extend_Time}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.extendcancelButton}
                                onPress={handleCloseModal}
                                activeOpacity={0.5}
                            >
                                <Text style={styles.extendcancelButtonText}>{language.Cancel}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>




        </View>
    );
};


export default DashBoard;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: backgroundColor,
    },
    scrollViewContent: {
        paddingBottom: '80%',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: white,
        height: '7%',
        paddingHorizontal: '5%',
        width: '100%',
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        color: title_Color,
        fontWeight: '500',
        fontFamily: Fonts.Roboto_Bold,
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
    contentContainer: {
        marginVertical: '2%',
        paddingHorizontal: '5%',
    },
    greeting: {
        fontSize: 20,
        marginBottom: '5%',
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Bold,
        // fontWeight: '700',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 45,
        borderColor: '#D7DBE0',
        borderWidth: 1,
    },
    input: {
        fontFamily: Fonts.Roboto_Regular,
        flex: 1,
        fontSize: 14,
        color: '#676767',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: '5%',
        marginVertical: '5%',
        marginLeft: '5%',
        marginRight: '5%',
    },
    CardText: {
        color: '#3F3F3F',
        // fontFamily: Fonts.Roboto_Regular,
        fontWeight: '600',
        fontSize: 16,
        // fontFamily: Fonts.Roboto_Bold,
    },
    LocationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: '5%',
    },
    LoactionText: {
        color: '#676767',
        left: '20%',
    },
    trainDetailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: '5%',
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
        color: title_Color,
    },
    trainStatus: {
        fontSize: 12,

        fontFamily: Fonts.Roboto_Italic
    },
    trainDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    leftDetails: {
        flexDirection: 'row',
        alignItems: 'center',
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
        fontSize: 14,
        color: '#989899',
        fontFamily: Fonts.Roboto_Regular,
    },
    rightDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flex: 1,
    },
    columnContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start ',
        marginHorizontal: 8,
    },
    timeLabel: {
        fontSize: 14,
        color: '#989899',
        marginBottom: 4,
        fontFamily: Fonts.Roboto_Regular,
    },
    timeValue: {
        fontSize: 16,
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,

    },
    stationDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    leftStation: {
        flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'center',\\
    },
    lineConnector: {
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 8, // Space between the connector and text
    },
    circle: {
        width: 15,
        height: 15,
        borderRadius: 10,
        backgroundColor: white,
        borderWidth: 1,
        borderColor: "#D4D4D8"
        // backgroundColor: '#D4D4D8',
    },
    verticalLine: {
        width: 1,
        height: 40,
        backgroundColor: '#D4D4D8',
    },
    stationTextContainer: {
        flexDirection: 'column',
        // alignItems: 'center',
        justifyContent: 'space-between',
    },
    stationText: {
        fontSize: 16,
        // marginBottom: '25%', // Space between the two station names
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,

    },
    rightStation: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    platformText: {
        fontSize: 16,
        marginBottom: '30%',
        color: '#3F3F3F',
        fontFamily: Fonts.Roboto_Regular,

    },
    statusText: {
        fontSize: 12,
        color: 'white',
        fontWeight: 'bold',
        padding: 8,
        borderRadius: 15,
        fontFamily: Fonts.Roboto_Regular,
    },

    modalOverlay1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer1: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 20,
    },
    modalHeader1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,

    },
    modalTitle1: {
        fontSize: 18,
        fontWeight: '600',
        color: title_Color
    },

    profileContent1: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    profileImageLarge1: {
        borderRadius: 40,
        marginRight: 15,
    },
    userName1: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#3F3F3F'
    },
    userRole1: {
        fontSize: 14,
        color: '#676767',
        fontFamily: Fonts.Roboto_Regular,

    },
    userDetailsContainer1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 3,

    },
    Name1: {
        flex: 1,
        textAlign: 'left',
        fontSize: 14,
        color: '#333',
        fontFamily: Fonts.Roboto_Regular,

    },
    UserName1: {
        flex: 2,
        textAlign: 'left',
        fontSize: 14,
        color: '#555',
        fontFamily: Fonts.Roboto_Regular,
    },

    logoutButton1: {
        alignSelf: 'center',
        backgroundColor: button_Color,
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: '10%',
    },
    logoutText1: {
        fontSize: 16,
        color: white,
        fontFamily: Fonts.Roboto_Regular,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    bottomSheetContainer: {
        backgroundColor: white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
    },
    closeButton: {
        alignSelf: 'flex-end',
    },

    modalContent: {
        flexDirection: 'column',
    },
    modalTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalLeftColumn: {
        flex: 1,
    },
    modalTrainName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#3F3F3F',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    locationText: {
        fontSize: 14,
        marginLeft: 10,
        color: '#676767',
    },
    image: {
        // bottom: "17%",
    },
    modalTrainStatus: {
        fontSize: 16,
        paddingHorizontal: 10,
        borderRadius: 20,
        bottom: 10,
        color: white,
        padding: 2,
        textAlign: 'center',
    },
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        // marginVertical: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        padding: 15,
        bottom: 10,
    },
    cardLeftContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardRightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginLeft: 20,
        justifyContent: 'center',

    },
    separatorLine: {
        width: 1,
        height: '100%',
        backgroundColor: '#E0E0E0',
    },
    cardTextContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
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
    timeContainer: {
        flexDirection: 'column',
    },
    closesInText: {
        fontSize: 12,
        color: white,
        // marginTop: 8,
        padding: 4,
        borderRadius: 10,
        textAlign: 'center',
    },

    closesInTime: {
        fontSize: 18,
        fontWeight: '600',
        color: red,
        marginTop: 2,
        textAlign: 'center'
    },

    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionButton: {
        flex: 0.48,
        padding: 15,
        borderRadius: 30,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    extendmodalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    extendmodalContainer: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        position: 'relative', // For alignment purposes
    },
    extendmodalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    extendmodalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    extendcloseButton: {
        fontSize: 18,
        color: 'red',
    },
    extendlabel: {
        fontSize: 16,
        marginTop: 10,
        color: '#676767',
    },
    extenddropdown: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        paddingVertical: 10,
        paddingHorizontal: 15,
        marginTop: 10,
    },
    dropdownContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropdownImage: {
        marginLeft: 10,
    },
    dropdownOverlay: {
        position: 'absolute',
        top: 120,
        left: 20,
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 5,
        borderColor: '#E5E7E8',
        borderWidth: 1,
        zIndex: 100,
    },
    dropdownOption: {
        padding: 8,


    },
    dropdownOptionText: {
        fontSize: 16,
        color: '#2F2F2F',
    },
    extendinput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 8,
        marginTop: 10,
        color: 'black',
    },
    extendButton: {
        backgroundColor: button_Color,
        padding: 15,
        borderRadius: 25,
        marginTop: 20,
        alignItems: 'center',
    },
    extendButtonText: {
        color: 'white',
        fontSize: 16,
    },
    extendcancelButton: {
        borderColor: button_Color,
        borderWidth: 1,
        padding: 15,
        borderRadius: 25,
        marginTop: 10,
        alignItems: 'center',
    },
    extendcancelButtonText: {
        color: button_Color,
        fontSize: 16,
    },
});
