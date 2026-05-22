import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { evaluate } from 'mathjs';

export default function CalculadoraScreen() {
  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    try {
      const res = evaluate(expressao);
      setResultado(res.toString());
    } catch {
      setResultado('Erro');
    }
  };

  const limpar = () => {
    setExpressao('');
    setResultado('');
  };

  const botoes = [
    'sin', 'cos', 'tan', '√', '(', ')', 
    '7', '8', '9', '/', 
    '4', '5', '6', '*', 
    '1', '2', '3', '-', 
    '0', '.', '+', '=', 'C'
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🔬 Calculadora Científica</Text>

      <View style={styles.displayContainer}>
        <TextInput 
          style={styles.display} 
          value={expressao} 
          editable={false} 
          placeholder="0"
        />
        <Text style={styles.resultado}>{resultado || '0'}</Text>
      </View>

      <View style={styles.teclado}>
        {botoes.map((btn) => (
          <TouchableOpacity
            key={btn}
            style={[
              styles.botao,
              btn === '=' && styles.botaoIgual,
              btn === 'C' && styles.botaoLimpar
            ]}
            onPress={() => {
              if (btn === '=') calcular();
              else if (btn === 'C') limpar();
              else if (btn === '√') setExpressao(expressao + 'sqrt(');
              else if (['sin','cos','tan'].includes(btn)) setExpressao(expressao + btn + '(');
              else setExpressao(expressao + btn);
            }}
          >
            <Text style={styles.textoBotao}>{btn}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#0a0a0a' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#fff', marginBottom: 20 },
  displayContainer: { marginBottom: 20 },
  display: { 
    backgroundColor: '#1f1f1f', 
    color: '#fff', 
    fontSize: 32, 
    padding: 20, 
    borderRadius: 12, 
    textAlign: 'right' 
  },
  resultado: { color: '#0f0', fontSize: 28, textAlign: 'right', marginTop: 8 },
  teclado: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  botao: { 
    width: '22%', 
    height: 70, 
    backgroundColor: '#333', 
    justifyContent: 'center', 
    alignItems: 'center', 
    margin: 5, 
    borderRadius: 12 
  },
  botaoIgual: { backgroundColor: '#007AFF' },
  botaoLimpar: { backgroundColor: '#ff3b30' },
  textoBotao: { color: '#fff', fontSize: 20, fontWeight: '600' }
});