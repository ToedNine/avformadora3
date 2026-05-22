import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.emoji}>🎓</Text>
        <Text style={styles.title}>Estuda+</Text>
        <Text style={styles.subtitle}>Seu companheiro de estudos</Text>
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeText}>Olá, estudante! 👋</Text>
        <Text style={styles.motivational}>
          Vamos organizar seus estudos e conquistar seus objetivos hoje?
        </Text>
      </View>

      <Text style={styles.sectionTitle}>O que você quer fazer agora?</Text>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={[styles.cardButton, { backgroundColor: '#007AFF' }]}
          onPress={() => router.push('/(tabs)/notas')}   // ← alterado
        >
          <Text style={styles.cardEmoji}>📝</Text>
          <Text style={styles.cardTitle}>Minhas Anotações</Text>
          <Text style={styles.cardDesc}>Registre ideias e conteúdos importantes</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.cardButton, { backgroundColor: '#28a745' }]}
          onPress={() => router.push('/(tabs)/cronograma')}   // ← alterado
        >
          <Text style={styles.cardEmoji}>📅</Text>
          <Text style={styles.cardTitle}>Cronograma</Text>
          <Text style={styles.cardDesc}>Organize seus horários de estudo</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Lembre-se: consistência é o segredo do sucesso! 💪
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 4,
  },
  welcomeCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  motivational: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    marginLeft: 4,
  },
  buttonsContainer: {
    gap: 16,
  },
  cardButton: {
    padding: 20,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 15,
    color: '#ffffffcc',
    lineHeight: 22,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
    color: '#888',
    fontStyle: 'italic',
  },
});