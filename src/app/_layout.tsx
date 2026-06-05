import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index"
                    options={ { headerTitle: "Início" } } />
      <Stack.Screen name="products/index"
                    options={ { headerTitle: "Produtos" } } />
      <Stack.Screen name="products/[id]" 
                    options={ { headerTitle: "Detalhe do produto", 
                                
                    }} />
    </Stack>
  );
}
