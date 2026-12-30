import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { ProductCard } from '../../components/common/ProductCard';
import { Discovery, discover, initial } from './Discovery';
import { colors, spacing, radius, typography } from '../../theme';
import type { Product } from '../../types/product';

type Props = {
  onOpen: (id: string) => void;
  onAdd: (product: Product) => void;
};

function CollectionHeader() {
  return (
    <>
      <View style={styles.banner}>
        <Text style={styles.title}>New arrivals</Text>
        <Image
          accessible={false}
          source={require('../../assets/products/track-jacket.jpg')}
          style={styles.hero}
        />
      </View>
      <Text accessibilityRole="header" style={styles.heading}>
        Shop essentials
      </Text>
    </>
  );
}

export function ProductGrid({ onOpen, onAdd }: Props) {
  const [filters, change] = React.useState(initial);
  const products = discover(filters);
  const { width } = useWindowDimensions();
  const gutter = width < 360 ? spacing.sm : spacing.md;
  const cardWidth = (Math.min(width, 760) - 3 * gutter) / 2;
  return (
    <FlatList
      data={products}
      keyboardShouldPersistTaps="handled"
      keyExtractor={product => product.id}
      numColumns={2}
      contentContainerStyle={{
        paddingHorizontal: gutter,
        paddingBottom: spacing.xl,
      }}
      columnWrapperStyle={{ gap: gutter, marginBottom: spacing.lg }}
      ListHeaderComponent={
        <>
          <CollectionHeader />
          <Discovery
            filters={filters}
            change={change}
            count={products.length}
          />
        </>
      }
      ListEmptyComponent={
        <Text style={styles.heading}>
          No matches. Try another search or reset filters.
        </Text>
      }
      renderItem={({ item }) => (
        <View style={{ width: cardWidth }}>
          <ProductCard
            product={item}
            onOpen={() => onOpen(item.id)}
            onAdd={() => onAdd(item)}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius,
    overflow: 'hidden',
  },
  title: {
    flex: 1,
    padding: spacing.sm,
    color: colors.surface,
    fontWeight: '900',
    fontSize: 28,
    letterSpacing: -1,
  },
  hero: { width: '48%', aspectRatio: 1, maxHeight: 240 },
  heading: {
    ...typography.heading,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    color: colors.ink,
  },
});
