import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';

import { db } from '../../src/firebase'; // ajuste o caminho se necessário
import { 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';

const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

export default function CronogramaScreen() {
  const [diaSelecionado, setDiaSelecionado] = useState('Segunda');
  const [materia, setMateria] = useState('');
  const [horario, setHorario] = useState('');
  const [cronograma, setCronograma] = useState<{ [key: string]: any[] }>({});
  const [carregando, setCarregando] = useState(true);

  // Carregar dados em tempo real
  useEffect(() => {
    const q = query(collection(db, "cronograma"), orderBy("data", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosItens: any[] = [];
      snapshot.forEach((doc) => {
        todosItens.push({ id: doc.id, ...doc.data() });
      });

      // Agrupar por dia
      const agrupado: { [key: string]: any[] } = {};
      diasSemana.forEach(dia => agrupado[dia] = []);
      
      todosItens.forEach(item => {
        if (agrupado[item.dia]) {
          agrupado[item.dia].push(item);
        }
      });

      setCronograma(agrupado);
      setCarregando(false);
    });

    return () => unsubscribe();
  }, []);

  const adicionarHorario = async () => {
    if (!materia.trim() || !horario.trim()) {
      Alert.alert('Erro', 'Preencha matéria e horário!');
      return;
    }

    try {
      await addDoc(collection(db, "cronograma"), {
        dia: diaSelecionado,
        materia: materia.trim(),
        horario: horario.trim(),
        data: serverTimestamp(),
      });

      setMateria('');
      setHorario('');
      Alert.alert('✅ Adicionado', `${horario} - ${materia}`);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível adicionar');
    }
  };

  const excluirHorario = async (id: string) => {
    Alert.alert(
      'Excluir horário',
      'Tem certeza?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "cronograma", id));
            } catch (e) {
              Alert.alert('Erro ao excluir');
            }
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📅 Cronograma de Estudos</Text>

      {/* Seleção de dias */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.diasContainer}>
        {diasSemana.map(dia => (
          <TouchableOpacity
            key={dia}
            style={[styles.diaBtn, diaSelecionado === dia && styles.diaAtivo]}
            onPress={() => setDiaSelecionado(dia)}
          >
            <Text style={diaSelecionado === dia ? styles.diaTextoAtivo : styles.diaTexto}>
              {dia}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TextInput
        style={styles.input}
        placeholder="Matéria / Atividade"
        value={materia}
        onChangeText={setMateria}
      />
      <TextInput
        style={styles.input}
        placeholder="Horário (ex: 14:00 - 15:30)"
        value={horario}
        onChangeText={setHorario}
      />

      <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarHorario}>
        <Text style={styles.botaoTexto}>Adicionar no {diaSelecionado}</Text>
      </TouchableOpacity>

      {/* Lista de todos os dias */}
      {diasSemana.map(dia => (
        <View key={dia} style={styles.card}>
          <Text style={styles.diaTitulo}>{dia}</Text>
          
          {(cronograma[dia] || []).length > 0 ? (
            cronograma[dia].map(item => (
              <View key={item.id} style={styles.itemContainer}>
                <Text style={styles.item}>
                  • {item.horario} — {item.materia}
                </Text>
                <TouchableOpacity 
                  onPress={() => excluirHorario(item.id)}
                  style={styles.btnExcluir}
                >
                  <Text style={{ color: '#ff3b30' }}>Excluir</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text style={styles.vazio}>Nenhum horário cadastrado</Text>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  diasContainer: { marginBottom: 20 },
  diaBtn: { paddingHorizontal: 16, paddingVertical: 10, marginRight: 8, backgroundColor: '#e0e0e0', borderRadius: 8 },
  diaAtivo: { backgroundColor: '#007AFF' },
  diaTexto: { fontSize: 14 },
  diaTextoAtivo: { color: '#fff', fontWeight: 'bold' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#ccc' },
  botaoAdicionar: { backgroundColor: '#28a745', padding: 16, borderRadius: 10, alignItems: 'center', marginBottom: 25 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#fff', padding: 16, marginBottom: 16, borderRadius: 12 },
  diaTitulo: { fontSize: 18, fontWeight: 'bold', color: '#007AFF', marginBottom: 12 },
  itemContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginVertical: 6 
  },
  item: { fontSize: 16, flex: 1 },
  vazio: { fontStyle: 'italic', color: '#888', textAlign: 'center', marginTop: 10 },
  btnExcluir: { padding: 4 },
});