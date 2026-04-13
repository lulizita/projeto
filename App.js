import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [jogos, setJogos] = useState([
    { id: '1', nome: 'Minecraft' },
    { id: '2', nome: 'FIFA 25' },
  ]);

  const [texto, setTexto] = useState('');

  function adicionarJogo() {
    if (texto === '') return;

    const novoJogo = {
      id: Date.now().toString(),
      nome: texto,
    };

    setJogos([...jogos, novoJogo]);
    setTexto('');
  }

  function removerJogo(id) {
    setJogos(jogos.filter(jogo => jogo.id !== id));
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>🎮 Meu Backlog</Text>

      {/* Área de entrada */}
      <View style={styles.areaEntrada}>
        <TextInput
          style={styles.input}
          placeholder="Nome do jogo..."
          placeholderTextColor="#7a70cc"
          value={texto}
          onChangeText={setTexto}
        />
        <TouchableOpacity style={styles.botao} onPress={adicionarJogo}>
          <Text style={styles.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de jogos */}
      <FlatList
        data={jogos}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum jogo na lista ainda!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nomeJogo}>{item.nome}</Text>
            <TouchableOpacity onPress={() => removerJogo(item.id)}>
              <Text style={styles.botaoRemover}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#e0d7ff',
  },

  // Área de entrada
  areaEntrada: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#6c63ff',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2a2a45',
    fontSize: 15,
    color: '#e0d7ff',
  },
  botao: {
    backgroundColor: '#6c63ff',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Card de cada jogo
  card: {
    backgroundColor: '#2a2a45',
    borderRadius: 8,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6c63ff',
  },
  nomeJogo: {
    fontSize: 16,
    color: '#e0d7ff',
  },
  botaoRemover: {
    color: '#ff6b8a',
    fontWeight: 'bold',
  },

  // Lista vazia
  listaVazia: {
    textAlign: 'center',
    color: '#6c63ff',
    marginTop: 40,
    fontSize: 16,
  },
});
