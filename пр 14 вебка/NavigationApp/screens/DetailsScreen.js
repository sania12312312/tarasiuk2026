
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ navigation, route }) {
  const { name, price } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Деталі товару</Text>

      <Text style={styles.text}>Назва: {name}</Text>
      <Text style={styles.text}>Ціна: {price} грн</Text>

      <Button
        title="Назад"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 20,
  },
});