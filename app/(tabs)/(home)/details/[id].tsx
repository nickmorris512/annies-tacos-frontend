import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import styles from '../../../styles';

export default function DetailsScreen() {
    const {id} = useLocalSearchParams();

    return (
        <View style={styles.container}>
            <Text>Details of user {id}</Text>
        </View>
    );
}
