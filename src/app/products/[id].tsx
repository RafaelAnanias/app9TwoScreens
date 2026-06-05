import { useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Produto() {

  const params = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        {params.nome}
      </Text>

      <Image
        source={{ uri: params.imagem as string }}
        style={styles.image}
      />

      <Text style={styles.preco}>
        {params.preco}
      </Text>

      <Text style={styles.descricao}>
        {params.descricao}
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center'
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20
  },

  preco: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10
  },

  descricao: {
    fontSize: 16,
    textAlign: 'center'
  }
});