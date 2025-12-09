import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@onboarding_completed';

export const StorageService = {
  // Vérifier si l'onboarding a été complété
  async hasCompletedOnboarding(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      return value === 'true';
    } catch (error) {
      console.error('Erreur lors de la lecture du storage:', error);
      return false;
    }
  },

  // Marquer l'onboarding comme complété
  async setOnboardingCompleted(): Promise<void> {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.error('Erreur lors de l\'écriture du storage:', error);
    }
  },

  // Réinitialiser l'onboarding (utile pour le développement)
  async resetOnboarding(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ONBOARDING_KEY);
    } catch (error) {
      console.error('Erreur lors de la suppression du storage:', error);
    }
  },
};
