import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import HealthKit from '@kingstinct/react-native-healthkit';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface HealthStats {
  steps: number;
  calories: number;
  distance: number;
  heartRate: number;
}

export default function PageAccueil() {
  const [healthStats, setHealthStats] = useState<HealthStats>({
    steps: 0,
    calories: 0,
    distance: 0,
    heartRate: 0,
  });
  const [greeting, setGreeting] = useState('Bonjour');

  useEffect(() => {
    updateGreeting();
    if (Platform.OS === 'ios') {
      loadHealthData();
    }
  }, []);

  const updateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Bonjour');
    else if (hour < 18) setGreeting('Bon après-midi');
    else setGreeting('Bonsoir');
  };

  const loadHealthData = async () => {
    try {
      const isAvailable = await HealthKit.isHealthDataAvailable();
      if (!isAvailable) return;

      // Simuler des données pour l'exemple
      // En production, vous récupéreriez les vraies données HealthKit
      setHealthStats({
        steps: 8543,
        calories: 342,
        distance: 6.2,
        heartRate: 72,
      });
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    }
  };

  return (
    <ScrollView style={styles.scrollView}>
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText type="title" style={styles.greeting}>
              {greeting} ! 👋
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Prêt pour votre entraînement ?
            </ThemedText>
          </View>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
            contentFit="contain"
          />
        </View>

        {/* Stats Cards */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Vos statistiques du jour
        </ThemedText>
        
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, styles.stepsCard]}>
            <Text style={styles.statIcon}>👟</Text>
            <ThemedText style={styles.statValue}>{healthStats.steps.toLocaleString()}</ThemedText>
            <ThemedText style={styles.statLabel}>Pas</ThemedText>
          </View>

          <View style={[styles.statCard, styles.caloriesCard]}>
            <Text style={styles.statIcon}>🔥</Text>
            <ThemedText style={styles.statValue}>{healthStats.calories}</ThemedText>
            <ThemedText style={styles.statLabel}>Calories</ThemedText>
          </View>

          <View style={[styles.statCard, styles.distanceCard]}>
            <Text style={styles.statIcon}>🏃‍♂️</Text>
            <ThemedText style={styles.statValue}>{healthStats.distance} km</ThemedText>
            <ThemedText style={styles.statLabel}>Distance</ThemedText>
          </View>

          <View style={[styles.statCard, styles.heartCard]}>
            <Text style={styles.statIcon}>❤️</Text>
            <ThemedText style={styles.statValue}>{healthStats.heartRate} bpm</ThemedText>
            <ThemedText style={styles.statLabel}>Fréquence</ThemedText>
          </View>
        </View>

        {/* Quick Actions */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Actions rapides
        </ThemedText>

        <TouchableOpacity style={styles.actionButton}>
          <View style={styles.actionContent}>
            <Text style={styles.actionIcon}>🏋️</Text>
            <View style={styles.actionText}>
              <ThemedText type="defaultSemiBold">Nouvel exercice</ThemedText>
              <ThemedText style={styles.actionDescription}>
                Créer un exercice personnalisé
              </ThemedText>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <View style={styles.actionContent}>
            <Text style={styles.actionIcon}>📊</Text>
            <View style={styles.actionText}>
              <ThemedText type="defaultSemiBold">Mes statistiques</ThemedText>
              <ThemedText style={styles.actionDescription}>
                Voir votre progression
              </ThemedText>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <View style={styles.actionContent}>
            <Text style={styles.actionIcon}>🎯</Text>
            <View style={styles.actionText}>
              <ThemedText type="defaultSemiBold">Mes objectifs</ThemedText>
              <ThemedText style={styles.actionDescription}>
                Définir vos objectifs
              </ThemedText>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* Motivation Card */}
        <View style={styles.motivationCard}>
          <Text style={styles.motivationIcon}>💪</Text>
          <ThemedText type="defaultSemiBold" style={styles.motivationText}>
            Vous êtes sur la bonne voie !
          </ThemedText>
          <ThemedText style={styles.motivationSubtext}>
            Continuez comme ça pour atteindre vos objectifs
          </ThemedText>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  greeting: {
    fontSize: 32,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  logo: {
    width: 60,
    height: 60,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 16,
    marginTop: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  stepsCard: {
    backgroundColor: '#E3F2FD',
  },
  caloriesCard: {
    backgroundColor: '#FFF3E0',
  },
  distanceCard: {
    backgroundColor: '#F3E5F5',
  },
  heartCard: {
    backgroundColor: '#FFEBEE',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    marginBottom: 12,
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  actionText: {
    flex: 1,
  },
  actionDescription: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
    opacity: 0.3,
    marginLeft: 8,
  },
  motivationCard: {
    backgroundColor: '#E8F5E9',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  motivationIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  motivationText: {
    fontSize: 18,
    marginBottom: 8,
    textAlign: 'center',
  },
  motivationSubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
});
