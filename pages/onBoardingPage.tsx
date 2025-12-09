import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useHealthKit } from '@/hooks/use-healthkit';
import { useNotifications } from '@/hooks/use-notifications';
import { Image } from 'expo-image';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from 'react-native';

const { width } = Dimensions.get('window');

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: any;
  action?: () => Promise<void>;
  actionLabel?: string;
}

export const OnBoardingPage: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { requestPermissions: requestHealthKit } = useHealthKit();
  const { requestPermissions: requestNotifications } = useNotifications();

  const steps: OnboardingStep[] = [
    {
      id: '1',
      title: 'Bienvenue sur Training Day ! ',
      description: 'Créer vos propres excercices de fitness et assurez suivi de vos données de santé.',
      image: require('@/assets/images/logo.png'),
    },
    {
      id: '2',
      title: 'Suivez vos activités',
      description: 'Comptez vos pas, surveillez votre fréquence cardiaque et mesurez vos calories brûlées.',
      icon: '🏃‍♂️',
    },
    {
      id: '3',
      title: 'Notifications',
      description: 'Recevez des rappels et des encouragements pour rester actif.',
      icon: '🔔',
      action: async () => {
        await requestNotifications();
      },
      actionLabel: 'Autoriser les notifications',
    },
    {
      id: '4',
      title: 'Données de santé',
      description: 'Autorisez Training Day à récupérer vos donnés de santé pour des statistiques précises et personnalisées.',
      icon: '❤️',
      action: async () => {
        await requestHealthKit();
      },
      actionLabel: 'Autoriser HealthKit',
    },
  ];

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const handleNext = async () => {
    const currentStep = steps[currentIndex];
    
    if (currentStep.action) {
      await currentStep.action();
    }

    if (currentIndex < steps.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const renderItem = ({ item }: { item: OnboardingStep }) => (
    <View style={styles.slide}>
      {item.image ? (
        <Image source={item.image} style={styles.image} contentFit="contain" />
      ) : (
        <Text style={styles.icon}>{item.icon}</Text>
      )}
      <ThemedText type="title" style={styles.title}>
        {item.title}
      </ThemedText>
      <ThemedText style={styles.description}>{item.description}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={steps}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        scrollEnabled={true}
      />

      <View style={styles.pagination}>
        {steps.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        {currentIndex < steps.length - 1 && (
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>Passer</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Text style={styles.nextText}>
            {currentIndex === steps.length - 1
              ? 'Commencer'
              : steps[currentIndex].actionLabel || 'Suivant'}
          </Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  icon: {
    fontSize: 100,
    marginBottom: 40,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#007AFF',
    width: 24,
  },
  inactiveDot: {
    backgroundColor: '#C7C7CC',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  skipButton: {
    padding: 15,
  },
  skipText: {
    color: '#8E8E93',
    fontSize: 16,
  },
  nextButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
