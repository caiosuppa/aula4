import { Text, SafeAreaView, View} from 'react-native';

import mascara from './css/estilo.js';
export default function App() {
  return (
    <SafeAreaView style={mascara.container}>
      <Text style={mascara.paragraph}>
      Aula 4
      </Text>
    <View style={mascara.cavalo}>
      <Text style= {mascara.caio}>Caio
      </Text>
    </View>
    <View style={mascara.meia}>
    <Text>ADS</Text>
    </View>
    </SafeAreaView>
  );
}
