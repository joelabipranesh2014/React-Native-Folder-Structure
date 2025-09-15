import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    StatusBar,
    TouchableOpacity,
    Modal,
    TextInput,

} from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';

// Images
import { back } from '../../Assets/Images/back';
import { alertImage } from '../../Assets/Images/alert';
import { closeButton } from '../../Assets/Images/close_line';

// Colors
import { backgroundColor, white, button_Color, placeholderTextColor } from '../../Assets/Colors/Colors';

// Language
import { language } from '../../Constants/Language/en';
import { warningImage } from '../../Assets/Images/warning';



const Scan_Qr_Screen = ({ route }) => {
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [trainDetailsModalVisible, setTrainDetailsModalVisible] = useState(false);

    const handleBack = () => {
        navigation.goBack();
    };

    const handleOpenModal = () => {
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
    };

    const handleTrainDetailsModal = () => {
        setModalVisible(false);  // Close the first modal
        setTrainDetailsModalVisible(true);  // Open the second modal
    };

    // Handle closing the second modal
    const handleCloseTrainDetailsModal = () => {
        setTrainDetailsModalVisible(false);
    };





    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={white} barStyle="dark-content" />

            {/* Top Bar */}
            <View style={styles.topBar}>
                <TouchableOpacity onPress={handleBack} activeOpacity={0.5} style={styles.backButton}>
                    <SvgXml xml={back} width="30" height="30" />
                </TouchableOpacity>
                <Text style={styles.title}>{language.Passenger_CheckIn}</Text>
            </View>

            {/* Scanner Area */}
            <View style={styles.scannerArea}>
                <View style={styles.transparentSquare} />
            </View>

            {/* Action Text */}
            <TouchableOpacity onPress={handleOpenModal} style={styles.actionTextContainer} activeOpacity={1}>
                <SvgXml xml={alertImage} width="25" height="25" style={styles.alertImage} />
                <Text style={styles.actionText}>{language.Scan_Boarding_Pass}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleOpenModal} activeOpacity={1} >
                <Text style={styles.AlertText}>{language.Alert_Text}</Text>
            </TouchableOpacity>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.logoutButton1} activeOpacity={0.5}>
                    <Text style={styles.logoutText1}>{language.Scan_Capture_QR}</Text>
                </TouchableOpacity>
            </View>

            {/* Modal */}
            <Modal
                transparent={true}
                visible={modalVisible}
                animationType='fade'
                onRequestClose={handleCloseModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.extendmodalHeader}>
                            <TouchableOpacity activeOpacity={0.5} onPress={handleCloseModal}>
                                <SvgXml xml={closeButton} width="25" height="25" style={styles.closeButton} />
                            </TouchableOpacity>
                        </View>

                        <SvgXml xml={warningImage} width='50' height='50' />
                        <Text style={styles.modalTitle1}>{language.Something_Went_Wrong}</Text>
                        <Text style={styles.modalText}>{language.Try_later_text}</Text>
                        <View style={styles.modalButtonContainer}>
                            <TouchableOpacity style={styles.modalButton} activeOpacity={0.5} onPress={handleCloseModal}>
                                <Text style={styles.modalButtonText}>{language.Scan_Again}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.modalCancelButton}
                                activeOpacity={0.5}
                                onPress={handleTrainDetailsModal}
                            >
                                <Text style={styles.modalCancelButtonText}>{language.Enter_Ticket_Details}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>




            <Modal
                transparent={true}
                visible={trainDetailsModalVisible}
                animationType='fade'
                onRequestClose={handleCloseTrainDetailsModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle2}>{language.Enter_Ticket_Details}</Text>

                            <TouchableOpacity activeOpacity={0.5} onPress={handleCloseTrainDetailsModal}>
                                <SvgXml xml={closeButton} width="25" height="25" style={styles.closeButton} />
                            </TouchableOpacity>
                        </View>



                        {/* Input Fields with Labels */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>{language.Ticket_Number}</Text>
                            <TextInput
                                style={styles.inputField}
                                placeholder={language.Enter_Ticket_Number}
                                keyboardType="numeric"
                                placeholderTextColor='lightgrey'

                            />

                            <Text style={styles.inputLabel}>{language.LastName}</Text>
                            <TextInput
                                style={styles.inputField}
                                placeholder={language.Enter_passenger_Name}
                                placeholderTextColor='lightgrey'

                            />
                        </View>

                        {/* Buttons */}
                        <View style={styles.modalButtonContainer}>
                            <TouchableOpacity style={styles.modalButton} activeOpacity={0.5}>
                                <Text style={styles.modalButtonText}>{language.Check_In}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.modalCancelButton}
                                activeOpacity={0.5}
                                onPress={handleCloseTrainDetailsModal}
                            >
                                <Text style={styles.modalCancelButtonText}>{language.Cancel}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

        </View>
    );
};

export default Scan_Qr_Screen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: white,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        height: '7%',
        paddingHorizontal: '5%',
        width: '100%',
        position: 'relative',
    },
    backButton: {
        position: 'absolute',
        left: 16,
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        color: '#762930',
        fontWeight: '600',
    },
    scannerArea: {
        flex: 0.8,
        backgroundColor: '#202020',
        alignItems: 'center',
        justifyContent: 'center',
    },
    transparentSquare: {
        width: '60%',
        height: '50%',
        borderRadius: 10,
        backgroundColor: '#2F2F2F',
    },
    suggestionText: {
        color: 'white',
        fontSize: 14,
        marginTop: 16,
    },
    actionTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginVertical: 10,
        marginHorizontal: 14,
        marginTop: 10,
    },

    actionText: {
        color: '#3F3F3F',
        fontSize: 17,
        fontWeight: '700',
        left: 10,
    },
    AlertText: {
        color: '#676767',
        fontSize: 14,
        marginHorizontal: 18,
        top: 5,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: '80%',
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    extendmodalHeader: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        // padding: 10,
        width: '100%',
    },
    modalTitle1: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3F3F3F',
        marginVertical: 8,

    },
    modalTitle2: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3F3F3F',
        // marginVertical: 8,

    },
    modalText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        color: '#676767',
    },
    modalButtonContainer: {
        flexDirection: 'column',
        width: '100%',
        alignItems: 'stretch',
        justifyContent: 'center',
    },
    modalButton: {
        width: '100%',
        paddingVertical: 12,
        backgroundColor: button_Color,
        borderRadius: 25,
        marginBottom: 10,
        alignItems: 'center',
    },
    modalButtonText: {
        color: 'white',
        fontSize: 16,
        // fontWeight: '600',
    },
    modalCancelButton: {
        width: '100%',
        paddingVertical: 13,
        backgroundColor: white,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: button_Color,
        alignItems: 'center',
    },
    modalCancelButtonText: {
        color: button_Color,
        fontSize: 16,
        // fontWeight: '600',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',  // Ensures it spans the full width
        // paddingHorizontal: 10, // Optional: Adds some space on the left and right
        marginBottom: 20, // Optional: Adjusts the spacing between the header and content
    },



    inputContainer: {
        width: '100%',
        // marginVertical: 20,
    },
    inputLabel: {
        fontSize: 14,
        color: '#676767',
        marginBottom: 5,
    },
    inputField: {
        width: '100%',
        padding: 5,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        backgroundColor: '#F7F7F7',
        color: '#2F2F2F',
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
        width: '90%',
        padding: 15,
        backgroundColor: '#F15D22',
        borderRadius: 25,
        alignItems: 'center',

    },
    logoutText1: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },

});
