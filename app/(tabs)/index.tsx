import React from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const screenWidth = Dimensions.get('window').width;

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section Minimal */}
        <View style={styles.heroSection}>
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.heroIcon}>
              <ThemedText style={styles.heroEmoji}>🎯</ThemedText>
            </View>
            <ThemedText style={styles.heroTitle}>
              Portfolio TPSI
            </ThemedText>
            <ThemedText style={styles.heroSubtitle}>
              Progetti di Programmazione
            </ThemedText>
            <View style={styles.heroDivider} />
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>3</ThemedText>
            <ThemedText style={styles.statLabel}>Progetti</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>4</ThemedText>
            <ThemedText style={styles.statLabel}>Tecnologie</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>100%</ThemedText>
            <ThemedText style={styles.statLabel}>React Native</ThemedText>
          </View>
        </View>

        {/* Projects Grid */}
        <View style={styles.projectsSection}>
          <ThemedText style={styles.sectionTitle}>Progetti Sviluppati</ThemedText>

          <View style={styles.projectsGrid}>
            <TouchableOpacity style={styles.projectCard} activeOpacity={0.9}>
              <View style={styles.projectIcon}>
                <ThemedText style={styles.projectEmoji}>🧮</ThemedText>
              </View>
              <View style={styles.projectContent}>
                <ThemedText style={styles.projectTitle}>Calcolatrice</ThemedText>
                <ThemedText style={styles.projectDesc}>
                  Calcolatrice semplice con operazioni aritmetiche di base
                </ThemedText>
                <View style={styles.projectStatus}>
                  <ThemedText style={styles.statusText}>✓ Completato</ThemedText>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.projectCard} activeOpacity={0.9}>
              <View style={styles.projectIcon}>
                <ThemedText style={styles.projectEmoji}>🔬</ThemedText>
              </View>
              <View style={styles.projectContent}>
                <ThemedText style={styles.projectTitle}>Calcolatrice Scientifica</ThemedText>
                <ThemedText style={styles.projectDesc}>
                  Versione avanzata con funzioni scientifiche e display migliorato
                </ThemedText>
                <View style={styles.projectStatus}>
                  <ThemedText style={styles.statusText}>✓ Completato</ThemedText>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.projectCard} activeOpacity={0.9}>
              <View style={styles.projectIcon}>
                <ThemedText style={styles.projectEmoji}>📋</ThemedText>
              </View>
              <View style={styles.projectContent}>
                <ThemedText style={styles.projectTitle}>To-Do App</ThemedText>
                <ThemedText style={styles.projectDesc}>
                  Gestione attività Kanban con persistenza e spostamento carte
                </ThemedText>
                <View style={styles.projectStatus}>
                  <ThemedText style={styles.statusText}>✓ Completato</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tech Stack */}
        <View style={styles.techSection}>
          <ThemedText style={styles.sectionTitle}>Tecnologie Utilizzate</ThemedText>
          <View style={styles.techGrid}>
            <View style={styles.techItem}>
              <View style={styles.techIconBg}>
                <ThemedText style={styles.techIcon}>⚛️</ThemedText>
              </View>
              <ThemedText style={styles.techName}>React Native</ThemedText>
            </View>
            <View style={styles.techItem}>
              <View style={styles.techIconBg}>
                <ThemedText style={styles.techIcon}>📱</ThemedText>
              </View>
              <ThemedText style={styles.techName}>Expo</ThemedText>
            </View>
            <View style={styles.techItem}>
              <View style={styles.techIconBg}>
                <ThemedText style={styles.techIcon}>🔷</ThemedText>
              </View>
              <ThemedText style={styles.techName}>TypeScript</ThemedText>
            </View>
            <View style={styles.techItem}>
              <View style={styles.techIconBg}>
                <ThemedText style={styles.techIcon}>🎨</ThemedText>
              </View>
              <ThemedText style={styles.techName}>Reanimated</ThemedText>
            </View>
          </View>
        </View>

        {/* About Card */}
        <View style={styles.aboutSection}>
          <View style={styles.aboutCard}>
            <View style={styles.aboutHeader}>
              <ThemedText style={styles.aboutIcon}>🎓</ThemedText>
              <ThemedText style={styles.aboutTitle}>Progetto Scolastico TPSI</ThemedText>
            </View>
            <ThemedText style={styles.aboutText}>
              Questa applicazione è stata sviluppata come progetto finale del corso di Tecnologie di Programmazione per il Sistema Informatico, dimostrando l'applicazione pratica delle competenze acquisite.
            </ThemedText>
            <ThemedText style={styles.aboutText}>
              Il progetto include gestione avanzata dello stato, persistenza dei dati, interfacce utente moderne e architetture scalabili.
            </ThemedText>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerContent}>
            <ThemedText style={styles.footerIcon}>✨</ThemedText>
            <ThemedText style={styles.footerText}>
              Sviluppato da Davide
            </ThemedText>
            <ThemedText style={styles.footerDate}>
              Maggio 2026
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  heroSection: {
    height: 280,
    backgroundColor: '#1e293b',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    zIndex: 2,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(37, 99, 235, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  heroEmoji: {
    fontSize: 36,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#f8fafc',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroDivider: {
    width: 60,
    height: 3,
    backgroundColor: '#3b82f6',
    borderRadius: 2,
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    color: '#cbd5e1',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
  statsSection: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: '#3b82f6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#334155',
    marginHorizontal: 12,
  },
  projectsSection: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 24,
    textAlign: 'center',
  },
  projectsGrid: {
    gap: 16,
  },
  projectCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  projectIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  projectEmoji: {
    fontSize: 24,
  },
  projectContent: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 20,
    marginBottom: 12,
  },
  projectStatus: {
    alignSelf: 'flex-start',
    backgroundColor: '#10b981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  techSection: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  techItem: {
    width: (screenWidth - 40 - 16) / 2,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  techIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  techIcon: {
    fontSize: 24,
  },
  techName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f8fafc',
    textAlign: 'center',
  },
  aboutSection: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  aboutCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  aboutIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#f8fafc',
    flex: 1,
  },
  aboutText: {
    fontSize: 14,
    color: '#cbd5e1',
    lineHeight: 22,
    marginBottom: 12,
  },
  footer: {
    backgroundColor: '#0f172a',
    paddingVertical: 32,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  footerContent: {
    alignItems: 'center',
  },
  footerIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 16,
    color: '#f8fafc',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  footerDate: {
    fontSize: 12,
    color: '#64748b',
  },
});
