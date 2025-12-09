import { useState } from 'react';
import { Alert } from 'react-native';

export interface NotificationPermissions {
  hasPermission: boolean | null;
  isLoading: boolean;
  error: string | null;
  requestPermissions: () => Promise<boolean>;
}

export const useNotifications = (): NotificationPermissions => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestPermissions = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      // Simuler la demande de permission avec une alerte
      return new Promise((resolve) => {
        Alert.alert(
          'Notifications',
          'Voulez-vous autoriser les notifications ?',
          [
            {
              text: 'Refuser',
              style: 'cancel',
              onPress: () => {
                setHasPermission(false);
                setError('Permission de notifications refusée');
                setIsLoading(false);
                resolve(false);
              },
            },
            {
              text: 'Autoriser',
              onPress: () => {
                setHasPermission(true);
                setIsLoading(false);
                resolve(true);
              },
            },
          ]
        );
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la demande de permission';
      setError(errorMessage);
      setHasPermission(false);
      setIsLoading(false);
      return false;
    }
  };

  return {
    hasPermission,
    isLoading,
    error,
    requestPermissions,
  };
};

