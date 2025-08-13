import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import styles from './styles';

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{ title: "Oops!  This screen doesn't exist" }} />
            <View style={styles.container}>
                <Link href="/">Go to home screen</Link>
            </View>
        </>
    );
}