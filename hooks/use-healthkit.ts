import HealthKit from '@kingstinct/react-native-healthkit';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export interface HealthKitPermissions {
  isAvailable: boolean;
  isAuthorized: boolean | null;
  isLoading: boolean;
  error: string | null;
  requestPermissions: () => Promise<void>;
}

export const useHealthKit = (): HealthKitPermissions => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    try {
      if (Platform.OS !== 'ios') {
        setIsAvailable(false);
        setIsLoading(false);
        return;
      }

      const available = await HealthKit.isHealthDataAvailable();
      setIsAvailable(available);
      setIsAuthorized(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const requestPermissions = async () => {
    try {
      setIsLoading(true);
      setError(null);

      if (!isAvailable) {
        throw new Error('HealthKit n\'est pas disponible sur cet appareil');
      }

      // Demander les permissions pour lire certaines données
      await HealthKit.requestAuthorization({
        toShare: [],
        toRead: [
          'HKQuantityTypeIdentifierStepCount',
          'HKQuantityTypeIdentifierHeartRate',
          'HKQuantityTypeIdentifierActiveEnergyBurned',
          'HKQuantityTypeIdentifierDistanceWalkingRunning',
        ] as any,
      });

      setIsAuthorized(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d\'obtenir les permissions');
      setIsAuthorized(false);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isAvailable,
    isAuthorized,
    isLoading,
    error,
    requestPermissions,
  };
};
