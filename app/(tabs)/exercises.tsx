import { StyleSheet, Text, View } from 'react-native';

//TODO: Implement Exercises screen
export default function ExercisesScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Exercises</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000000'
    },
    text: {
        color: '#fff',
        fontSize: 20
    }
});