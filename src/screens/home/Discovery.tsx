import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { mockProducts } from '../../data/products';
import { colors, radius, spacing, typography } from '../../theme';

const ranges = [
  'Any price',
  'Under Rs 2,000',
  'Rs 2,000–4,000',
  'Over Rs 4,000',
];
const orders = ['Featured', 'Price ↑', 'Price ↓'];
const categories = ['All', ...new Set(mockProducts.map(p => p.category))];
export const initial = {
  query: '',
  category: 'All',
  range: ranges[0],
  order: orders[0],
};
type Filters = typeof initial;

export function discover({ query, category, range, order }: Filters) {
  const term = query.trim().toLowerCase();
  const hits = mockProducts.filter(
    ({ name, category: group, pricePaisa: p }) =>
      name.toLowerCase().includes(term) &&
      (category === 'All' || category === group) &&
      (range === ranges[0] ||
        (range === ranges[1] && p < 200000) ||
        (range === ranges[2] && p >= 200000 && p <= 400000) ||
        (range === ranges[3] && p > 400000)),
  );
  if (order !== orders[0])
    hits.sort(
      (a, b) => (a.pricePaisa - b.pricePaisa) * (order === orders[1] ? 1 : -1),
    );
  return hits;
}

export function Discovery({
  filters,
  change,
  count,
}: {
  filters: Filters;
  change: (f: Filters) => void;
  count: number;
}) {
  function choices(key: 'category' | 'range' | 'order', options: string[]) {
    return (
      <View style={s.row}>
        {options.map(option => {
          const active = filters[key] === option;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityLabel={option}
              accessibilityState={{ selected: active }}
              onPress={() => change({ ...filters, [key]: option })}
              style={[s.chip, active && s.active]}
            >
              <Text style={[s.label, active && s.selected]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    );
  }
  return (
    <View style={s.controls}>
      <View style={s.search}>
        <View accessible={false} style={s.lens}>
          <View style={s.handle} />
        </View>
        <TextInput
          accessibilityLabel="Search products"
          placeholder="Search products"
          placeholderTextColor={colors.muted}
          style={s.input}
          value={filters.query}
          onChangeText={query => change({ ...filters, query })}
          returnKeyType="search"
        />
        {!!filters.query && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            style={s.clear}
            onPress={() => change({ ...filters, query: '' })}
          >
            <Text style={s.label}>✕</Text>
          </Pressable>
        )}
      </View>
      {choices('category', categories)}
      {choices('range', ranges)}
      {choices('order', orders)}
      <View style={s.results}>
        <Text accessibilityLiveRegion="polite" style={s.label}>
          {count} {count === 1 ? 'product' : 'products'}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reset all"
          onPress={() => change(initial)}
          style={s.clear}
        >
          <Text style={s.link}>Reset all</Text>
        </Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  controls: { gap: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    paddingHorizontal: 10,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: radius,
    backgroundColor: colors.placeholder,
  },
  active: { backgroundColor: colors.accent },
  label: { ...typography.caption, color: colors.ink },
  selected: { color: colors.surface },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius,
  },
  lens: {
    width: 15,
    height: 15,
    borderWidth: 2,
    borderColor: colors.muted,
    borderRadius: 8,
    marginHorizontal: 16,
  },
  handle: {
    position: 'absolute',
    backgroundColor: colors.muted,
    width: 7,
    height: 2,
    transform: [{ rotate: '45deg' }],
    top: 12,
    left: 9,
  },
  input: { flex: 1, minHeight: 48, color: colors.ink },
  clear: {
    minHeight: 48,
    minWidth: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: { ...typography.label, color: colors.accent },
  results: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
