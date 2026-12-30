import React, { useState } from 'react';
import { Image, Pressable, Text, View, StyleSheet } from 'react-native';
import type { Product } from '../../types/product';

export function Gallery({ product }: { product: Product }) {
  const [detail, setDetail] = useState(false);
  const [error, setError] = useState(false);
  // Companion product close-up generated with OpenAI image generation.
  const jacket = product.id === 'track-jacket';
  return (
    <View>
      <View style={s.frame}>
        {product.imageUrl && !error ? (
          <Image
            accessibilityLabel={product.name + (detail ? ' close-up' : '')}
            source={
              detail
                ? require('./jacket-detail.jpg')
                : { uri: product.imageUrl }
            }
            style={s.image}
            onError={() => setError(true)}
          />
        ) : (
          <Text>Image unavailable</Text>
        )}
      </View>
      {jacket && !error && !!product.imageUrl && (
        <View style={s.row}>
          {['Full view', 'Fabric detail'].map((label, i) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ selected: detail === !!i }}
              onPress={() => setDetail(!!i)}
              style={[s.tab, detail === !!i && s.active]}
            >
              <Text style={s.label}>{label}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  frame: {
    aspectRatio: 1,
    overflow: 'hidden',
    width: '100%',
    backgroundColor: '#EEF0F4',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { height: '100%', width: '100%' },

  row: { flexDirection: 'row', gap: 12 },
  tab: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 12 },
  active: { borderBottomWidth: 3, borderColor: '#244BDB' },
  label: { fontSize: 16, color: '#171717' },
});
