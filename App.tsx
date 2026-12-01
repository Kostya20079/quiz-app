import AsyncStorage from '@react-native-async-storage/async-storage';
import RootNavigator from './src/components/navigation/RootNavigator';
import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import WelcomeScreen from './src/screens/WelcomeScreen/WelcomeScreen';
import { NavigationContainer } from '@react-navigation/native';

const ACCEPTED_KEY = 'hasAccepted';

export default function App() {
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(ACCEPTED_KEY)
      .then((value) => {
        setAccepted(value === 'true');
      })
      .catch(() => {
        setAccepted(false);
      });
  }, []);

  const handleAccept = async () => {
    await AsyncStorage.setItem(ACCEPTED_KEY, 'true');
    setAccepted(true);
  };

  if (accepted === null) return <ActivityIndicator />;
  if (!accepted) return <WelcomeScreen onAccept={handleAccept} />;

  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>   
  );
}
