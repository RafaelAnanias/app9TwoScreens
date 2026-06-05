import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Inicio() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Loja Vitual</Text>

      <Link href="./products" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}  >Veja nossos produtos</Text>
        </Pressable>
      </Link>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
  },

  title: {
    fontSize: 30,
    marginBottom: 20,
  },

  button: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 5,
  },

  buttonText: {
    color: 'white',
  },
});
