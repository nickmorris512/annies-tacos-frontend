import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import styles from '../../styles';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      {/* <Link href="/details/1">View first user details</Link>
      <Link href="/details/2">View second user details</Link> */}
      <Link
        href={{
          pathname: '/details/[id]',
          params: { id: 'bacon'},
        }}>
          View user details
      </Link>
    </View>
  );
}