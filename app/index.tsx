import { ThemedView } from '@/components/themed-view';
import PageAccueil from '@/pages/accueilPage';
import { OnBoardingPage } from '@/pages/onBoardingPage';
import { StorageService } from '@/services/storage';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';

export default function HomeScreen() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const completed = await StorageService.hasCompletedOnboarding();
      setHasCompletedOnboarding(completed);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'onboarding:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnboardingComplete = async () => {
    await StorageService.setOnboardingCompleted();
    setHasCompletedOnboarding(true);
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (!hasCompletedOnboarding) {
    return <OnBoardingPage onComplete={handleOnboardingComplete} />;
  }

  return <PageAccueil />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
  },
});
