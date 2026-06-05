import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const produtos = [
  {
    id: 1,
    nome: 'Notebook',
    preco: 'R$ 3.000',
    descricao: 'Notebook para estudos.',
    imagem: 'https://imgs.extra.com.br/1576060247/1xg.jpg?imwidth=500'
  },
  {
    id: 2,
    nome: 'Mouse',
    preco: 'R$ 35,00',
    descricao: 'Mouse sem fio.',
    imagem: 'https://www.logitechstore.com.br/media/catalog/product/cache/105e6f420716e0751863c4b81f527d17/m/1/m187_1.png'
  },
  {
    id: 3,
    nome: 'Teclado',
    preco: 'R$ 80,00',
    descricao: 'Teclado mecânico.',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmZTU5CYTNuNdIdwsV2ch6lyE1jpY0damVHA&s'
  },
  {
    id: 4,
    nome: 'Microfone',
    preco: 'R$ 120,00',
    descricao: 'Captura som e voz.',
    imagem: 'https://images5.kabum.com.br/produtos/fotos/sync_mirakl/647935/Mini-Microfone-Lapela-Sem-Fio-Com-Redu-o-De-Ru-do_1728939070_gg.jpg'
  },
  {
    id: 5,
    nome: 'Webcam',
    preco: 'R$ 120,00',
    descricao: 'Capta imagens e vídeos',
    imagem: 'https://m.media-amazon.com/images/I/51OEgiWAoKL.jpg'
  },
    {
    id: 6,
    nome: 'HD Externo',
    preco: 'R$ 120,00',
    descricao: 'Dispositivo portátil de armazenamento de dados.',
    imagem: 'https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/oficinadosbits/media/uploads/produtos/foto/smzvlbkd/file.png'
  },
    {
    id: 7,
    nome: 'Pen Drive',
    preco: 'R$ 30,00',
    descricao: 'Dispositivo de armazenamento portátil.',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbp8geWchBclpijxzO2jjg73_b6JonCYbpEg&s'
  },
    {
    id: 8,
    nome: 'SSD Externo',
    preco: 'R$ 500,00',
    descricao: 'Dispositivo de armazenamento portátil.',
    imagem: 'https://images.tcdn.com.br/img/img_prod/1380318/ssd_externo_masterdrive_480gb_m2_ultra_rapido_gen_3x4_500mbs_373_1_b33e7cad3c1a991ca9c3e4ffe2ffd6b5.jpg'
  }
];

export default function Produtos() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Produtos</Text>

      {produtos.map((produto) => (
        <Link
          key={produto.id}
          href={{
            pathname: '/products/[id]',
            params: {
              id: produto.id,
              nome: produto.nome,
              preco: produto.preco,
              descricao: produto.descricao,
              imagem: produto.imagem
            }
          }}
          asChild
        >
          <Pressable style={styles.card}>
            <Text>{produto.nome}</Text>
          </Pressable>
        </Link>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  title: {
    fontSize: 30,
    marginBottom: 20,
    textAlign: 'center'
  },

  card: {
    padding: 15,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 5
  }
});