import React from 'react';
import { Pressable, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import type { Product } from '../../types/product';
import { ProductGrid } from './ProductGrid';

// Contract with #4. The navigator in #2 mounts Home under CartProvider.
const {
  useCart,
}: {
  useCart: () => { itemCount: number; addItem: (product: Product) => void };
} = require('../../context/CartContext');

type Props = {
  navigation: {
    navigate(route: 'Cart' | 'Account'): void;
    navigate(route: 'ProductDetails', params: { productId: string }): void;
  };
};

export function HomeScreen({ navigation }: Props) {
  const { itemCount, addItem } = useCart();
  function add(product: Product) {
    addItem(product);
    ToastAndroid.show(product.name + ' added to cart', ToastAndroid.SHORT);
  }
  return (
    <View style={styles.screen}>
      <View style={styles.bar}>
        <Text style={styles.logo}>
          SwishLad<Text style={styles.slash}> /</Text>
        </Text>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Account"
            style={styles.link}
            onPress={() => navigation.navigate('Account')}
          >
            <Text style={styles.label}>Account</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              'Cart, ' + itemCount + (itemCount === 1 ? ' item' : ' items')
            }
            style={styles.link}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.label}>Cart</Text>
            <Text accessibilityLiveRegion="polite" style={styles.badge}>
              {itemCount}
            </Text>
          </Pressable>
        </View>
      </View>
      <ProductGrid
        onOpen={productId =>
          navigation.navigate('ProductDetails', { productId })
        }
        onAdd={add}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    backgroundColor: colors.surface,
  },
  bar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  logo: {
    ...typography.heading,
    fontWeight: '900',
    fontStyle: 'italic',
    color: colors.ink,
    letterSpacing: -1,
  },
  slash: { color: colors.accent },
  actions: { flexDirection: 'row', gap: spacing.md, flexWrap: 'wrap' },
  link: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  label: { ...typography.label, color: colors.ink },
  badge: {
    ...typography.caption,
    minWidth: 24,
    padding: spacing.xs,
    textAlign: 'center',
    backgroundColor: colors.accent,
    color: colors.surface,
    borderRadius: 16,
  },
});
