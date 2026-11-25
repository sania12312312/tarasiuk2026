
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
  Image
} from 'react-native';

// Завдання 1. Лічильник
function Counter() {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    console.log('Лічильник:', count);
  }, [count]);

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Лічильник</Text>

      <Text style={[
        styles.counter,
        count === 0 && styles.gray,
        count > 0 && count <= 10 && styles.positive,
        count > 10 && styles.warning
      ]}>
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(prev => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Завдання 2. Картки товарів
type ProductProps = {
  title: string;
  price: number;
  image: string;
};

function ProductCard({ title, price, image }: ProductProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  return (
    <Pressable
      style={styles.productCard}
      onLongPress={() =>
        Alert.alert('Інформація про товар', `${title}\nЦіна: ${price} грн`)
      }
    >
      <Image source={{ uri: image }} style={styles.productImage} />

      <Text style={styles.productTitle}>{title}</Text>
      <Text style={styles.price}>{price} грн</Text>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite && styles.favoriteActive,
          pressed && styles.buttonPressed
        ]}
        onPress={() => setIsFavorite(prev => !prev)}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'В обраному ♥' : 'В обране ♡'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

// Завдання 3. Таймер
function Timer() {
  const [seconds, setSeconds] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Таймер</Text>

      <Text style={styles.timer}>{seconds} сек.</Text>

      <Pressable
        style={({ pressed }) => [
          styles.resetButton,
          pressed && styles.buttonPressed
        ]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

// Головний екран
export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Практична робота №5</Text>

      <Text style={styles.subtitle}>
        Стан, події та стилізація в React Native
      </Text>

      <Counter />

      <Timer />

      <View style={styles.section}>
        <Text style={styles.heading}>Товари</Text>

        <View style={styles.products}>
          <ProductCard
            title="Телефон"
            price={12000}
            image="https://picsum.photos/200/200?random=1"
          />

          <ProductCard
            title="Навушники"
            price={1500}
            image="https://picsum.photos/200/200?random=2"
          />

          <ProductCard
            title="Годинник"
            price={2500}
            image="https://picsum.photos/200/200?random=3"
          />
        </View>
      </View>
    </ScrollView>
  );
}

// Завдання 4 і 5. Стилізація та Flexbox
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    gap: 20,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 30,
  },

  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },

  section: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    gap: 12,
    alignItems: 'center',
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222',
  },

  counter: {
    fontSize: 45,
    fontWeight: 'bold',
  },

  gray: {
    color: 'gray',
  },

  positive: {
    color: 'green',
  },

  warning: {
    color: 'red',
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },

  button: {
    backgroundColor: '#2196f3',
    padding: 14,
    borderRadius: 10,
    minWidth: 55,
    alignItems: 'center',
  },

  resetButton: {
    backgroundColor: '#555',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  buttonPressed: {
    opacity: 0.5,
  },

  timer: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196f3',
  },

  products: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  productCard: {
    width: 145,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    gap: 8,
  },

  productImage: {
    width: 110,
    height: 110,
    borderRadius: 10,
  },

  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },

  price: {
    fontSize: 15,
    color: '#555',
  },

  favoriteButton: {
    backgroundColor: '#2196f3',
    padding: 9,
    borderRadius: 8,
  },

  favoriteActive: {
    backgroundColor: '#e91e63',
  },
});
