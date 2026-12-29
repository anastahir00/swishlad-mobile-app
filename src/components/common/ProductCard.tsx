import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, radius, typography } from '../../theme';
import type { Product } from '../../types/product';
import { PrimaryButton } from './PrimaryButton';

type Props = { product: Product; onOpen: () => void; onAdd: () => void };
const priceFormat = new Intl.NumberFormat('en-PK', {
  maximumFractionDigits: 2,
});

export function ProductCard({ product, onOpen, onAdd }: Props) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const price = 'Rs ' + priceFormat.format(product.pricePaisa / 100);
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={product.name + ', ' + price}
        style={styles.details}
        onPress={onOpen}
      >
        {product.imageUrl && product.imageUrl !== failedUrl ? (
          <Image
            accessible={false}
            style={styles.photo}
            source={{ uri: product.imageUrl }}
            onError={() => setFailedUrl(product.imageUrl)}
          />
        ) : (
          <View style={styles.photo}>
            <Text style={styles.fallback}>Image unavailable</Text>
          </View>
        )}
        <Text numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text style={styles.price}>{price}</Text>
      </Pressable>
      <PrimaryButton
        title="+ Add"
        accessibilityLabel={'Add ' + product.name + ' to cart'}
        onPress={onAdd}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: spacing.sm },
  details: { flexGrow: 1, gap: spacing.xs },
  photo: {
    aspectRatio: 1,
    width: '100%',
    borderRadius: radius,
    backgroundColor: colors.placeholder,
    justifyContent: 'center',
  },
  fallback: { ...typography.caption, color: colors.muted, textAlign: 'center' },
  name: { ...typography.label, color: colors.ink, marginTop: spacing.xs },
  price: { ...typography.body, color: colors.muted },
});
