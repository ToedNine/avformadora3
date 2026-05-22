import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

import { db } from '../../src/firebase';
import { 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  orderBy, 
  query, 
  serverTimestamp 
} from 'firebase/firestore';

export default function AnotacoesScreen() {
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [notas, setNotas] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "anotacoes"), orderBy("data", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: any[] = [];
      snapshot.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setNotas(lista);
      setCarregando(false);
    });

    return () => unsubscribe();
  }, []);

  const salvarNota = async () => {
    if (!conteudo.trim()) {
      Alert.alert('Erro', 'Escreva o conteúdo da anotação!');
      return;
    }

    try {
      await addDoc(collection(db, "anotacoes"), {
        titulo: titulo.trim() || 'Sem título',
        conteudo: conteudo.trim(),
        data: serverTimestamp(),
      });

      setTitulo('');
      setConteudo('');
      Alert.alert('✅ Sucesso', 'Anotação salva com sucesso!');
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível salvar a anotação');
    }
  };

  const excluirNota = async (id: string) => {
    Alert.alert(
      'Excluir anotação',
      'Tem certeza que deseja excluir?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "anotacoes", id));
              Alert.alert('Excluída com sucesso');
            } catch (e) {
              Alert.alert('Erro ao excluir');
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Minhas Anotações</Text>

      <TextInput
        style={styles.input}
        placeholder="Título (opcional)"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={[styles.input, { height: 160 }]}
        placeholder="Escreva sua anotação aqui..."
        value={conteudo}
        onChangeText={setConteudo}
        multiline
      />

      <TouchableOpacity style={styles.botao} onPress={salvarNota}>
        <Text style={styles.botaoTexto}>Salvar Anotação</Text>
      </TouchableOpacity>

      {carregando ? (
        <Text>Carregando anotações...</Text>
      ) : (
        <FlatList
          data={notas}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardConteudo}>{item.conteudo}</Text>
              <Text style={styles.data}>
                {item.data?.toDate ? 
                  item.data.toDate().toLocaleDateString('pt-BR') : 
                  'Sem data'}
              </Text>
              
              <TouchableOpacity 
                onPress={() => excluirNota(item.id)} 
                style={styles.btnExcluir}
              >
                <Text style={{ color: '#ff3b30', fontWeight: 'bold' }}>Excluir</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
  botao: { backgroundColor: '#007AFF', padding: 16, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#fff', padding: 16, marginBottom: 12, borderRadius: 12 },
  cardTitulo: { fontSize: 18, fontWeight: 'bold' },
  cardConteudo: { marginTop: 8, fontSize: 15, lineHeight: 22 },
  data: { marginTop: 10, fontSize: 12, color: '#666' },
  btnExcluir: { marginTop: 12, alignSelf: 'flex-end' }
});