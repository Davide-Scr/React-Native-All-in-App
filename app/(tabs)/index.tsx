import React from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const screenWidth = Dimensions.get('window').width;

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <ThemedText style={styles.heroEmoji}>📱</ThemedText>
          <ThemedText style={styles.heroTitle}>
            Applicazione Multi-Funzione
          </ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            I miei lavori di TPSI
          </ThemedText>
        </View>

        {/* Introduction Card */}
        <View style={styles.card}>
          <ThemedText style={styles.cardIcon}>💼</ThemedText>
          <ThemedText style={styles.cardTitle}>
            Benvenuto nel mio Portfolio
          </ThemedText>
          <ThemedText style={styles.cardDescription}>
            Questa applicazione raccoglie i progetti sviluppati durante il corso di TPSI (Tecnologie di Programmazione per il Sistema Informatico). Qui potrai trovare esempi di frontend moderno con React Native e Expo.
          </ThemedText>
        </View>

        {/* Features Grid */}
        <ThemedText style={styles.sectionTitle}>Funzionalità</ThemedText>
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <ThemedText style={styles.featureEmoji}>🧮</ThemedText>
            <ThemedText style={styles.featureTitle}>Calcolatrice</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Calcolatrice semplice con le 4 operazioni base
            </ThemedText>
          </View>

          <View style={styles.featureCard}>
            <ThemedText style={styles.featureEmoji}>🔢</ThemedText>
            <ThemedText style={styles.featureTitle}>Calcolatrice Scientifica</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Versione avanzata della calcolatrice
            </ThemedText>
          </View>

          <View style={styles.featureCard}>
            <ThemedText style={styles.featureEmoji}>📊</ThemedText>
            <ThemedText style={styles.featureTitle}>Gestione Attività</ThemedText>
            <ThemedText style={styles.featureDesc}>
              Board Kanban con drag & drop
            </ThemedText>
          </View>
        </View>

        {/* Tech Stack Section */}
        <ThemedText style={styles.sectionTitle}>Stack Tecnologico</ThemedText>
        <View style={styles.techSection}>
          <View style={styles.techTag}>
            <ThemedText style={styles.techText}>React Native</ThemedText>
          </View>
          <View style={styles.techTag}>
            <ThemedText style={styles.techText}>Expo</ThemedText>
          </View>
          <View style={styles.techTag}>
            <ThemedText style={styles.techText}>TypeScript</ThemedText>
          </View>
          <View style={styles.techTag}>
            <ThemedText style={styles.techText}>Reanimated</ThemedText>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.aboutCard}>
          <ThemedText style={styles.aboutTitle}>🎓 Progetto Scolastico</ThemedText>
          <ThemedText style={styles.aboutText}>
            Questo progetto è stato sviluppato come parte del corso TPSI, con l'obiettivo di imparare le tecnologie moderne di sviluppo mobile e desktop utilizzando React Native e Expo.
          </ThemedText>
          <ThemedText style={styles.aboutText}>
            L'applicazione dimostra concetti come: gestione dello stato, animazioni, gesture handling, e UI design moderno.
          </ThemedText>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>
            Davidé ✨ | 2026
          </ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  heroSection: {
    backgroundColor: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 72,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#bfdbfe',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1f2937',
    marginHorizontal: 20,
    marginTop: 32,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 16,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 22,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  featureCard: {
    width: (screenWidth - 52) / 2,
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    justifyContent: 'center',
  },
  featureEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDesc: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  techSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 24,
  },
  techTag: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  techText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  aboutCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 32,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 16,
    elevation: 3,
    borderTopWidth: 4,
    borderTopColor: '#10b981',
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 22,
    marginBottom: 12,
  },
  footer: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
