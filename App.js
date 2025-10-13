import { PaperProvider, Appbar } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import Ostoslista from './Ostoslista'; 

export default function App() {
  return (
    <PaperProvider>
      <Appbar.Header elevated>
        <Appbar.Content title="Ostoslista" />
      </Appbar.Header>
      <Ostoslista />
      <StatusBar style="auto" />
    </PaperProvider>
  );
}