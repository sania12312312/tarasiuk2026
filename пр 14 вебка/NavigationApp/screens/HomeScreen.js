
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Головний екран</Text>

      <Button
        title="Профіль"
        onPress={() => navigation.navigate('Profile')}
      />

      <Button
        title="Налаштування"
        onPress={() => navigation.navigate('Settings')}
      />

      <Text style={styles.subtitle}>Наші товари:</Text>

      <Button
        title="Ноутбук — 25 000 грн"
        onPress={() => navigation.navigate('Details', {
          name: 'Ноутбук',
          price: 25000
        })}
      />

      <Button
        title="Смартфон — 15 000 грн"
        onPress={() => navigation.navigate('Details', {
          name: 'Смартфон',
          price: 15000
        })}
      />

      <Button
        title="Навушники — 2 000 грн"
        onPress={() => navigation.navigate('Details', {
          name: 'Навушники',
          price: 2000
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
