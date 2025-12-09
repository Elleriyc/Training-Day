import { useHealthKit } from '@/hooks/use-healthkit';
import React, { useEffect } from 'react';
import { ActivityIndicator, Alert, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../components/themed-text';
import { ThemedView } from '../components/themed-view';

export const HealthKitPermissions: React.FC = () => {
  const { isAvailable, isAuthorized, isLoading, error, requestPermissions } = useHealthKit();

  useEffect(() => {
    if (Platform.OS === 'ios' && isAvailable && isAuthorized === null && !isLoading) {
      // Afficher la notification de demande de permission au chargement
      Alert.alert(
        'Accès aux données de santé',
        'Cette application souhaite accéder à vos données de santé pour :\n\n• Compter vos pas\n• Suivre votre fréquence cardiaque\n• Mesurer vos calories brûlées\n• Suivre vos distances parcourues',
        [
          {
            text: 'Refuser',
            style: 'cancel',
          },
          {
            text: 'Autoriser',
            onPress: requestPermissions,
          },
        ]
      );
    }
  }, [isAvailable, isAuthorized, isLoading, requestPermissions]);

  if (Platform.OS !== 'ios') {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>HealthKit</ThemedText>
        <ThemedText style={styles.message}>
          HealthKit n&apos;est disponible que sur iOS.
        </ThemedText>
      </ThemedView>
    );
  }

  if (!isAvailable) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>HealthKit</ThemedText>
        <ThemedText style={styles.message}>
          HealthKit n&apos;est pas disponible sur cet appareil.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Accès aux données de santé</ThemedText>
      
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <ThemedText style={styles.loadingText}>Chargement...</ThemedText>
        </View>
      ) : (
        <>
          {isAuthorized === null && (
            <ThemedText style={styles.message}>
              Cette application souhaite accéder à vos données de santé pour :
              {'\n\n'}
              • Compter vos pas{'\n'}
              • Suivre votre fréquence cardiaque{'\n'}
              • Mesurer vos calories brûlées{'\n'}
              • Suivre vos distances parcourues
            </ThemedText>
          )}

          {isAuthorized === true && (
            <View style={styles.successContainer}>
              <ThemedText style={styles.successText}>✓</ThemedText>
              <ThemedText style={styles.message}>
                Accès aux données de santé autorisé
              </ThemedText>
            </View>
          )}

          {isAuthorized === false && error && (
            <View style={styles.errorContainer}>
              <ThemedText style={styles.errorText}>
                {error}
              </ThemedText>
            </View>
          )}

          {isAuthorized !== true && (
            <TouchableOpacity
              style={styles.button}
              onPress={requestPermissions}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isAuthorized === false ? 'Réessayer' : 'Autoriser l\'accès'}
              </Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  successText: {
    fontSize: 48,
    color: '#4CAF50',
    marginBottom: 10,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorText: {
    color: '#C62828',
    fontSize: 14,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
