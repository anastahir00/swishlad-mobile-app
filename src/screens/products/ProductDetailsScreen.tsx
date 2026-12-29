import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ToastAndroid,
} from 'react-native';
import { getProductById } from '../../data/products';
import type { Product } from '../../types/product';
import { Gallery } from '../../components/products/Gallery';
import { useWishlist } from './WishlistProvider';

type Navigation = {
  goBack: () => void;
  navigate: (name: 'ProductDetails', params: { productId: string }) => void;
};
type Details = {
  navigation: Navigation;
  route: { params: { productId: string } };
  addItem: (product: Product) => void;
};
function money(paisa: number) {
  return 'Rs ' + (paisa / 100).toLocaleString('en-PK');
}
function Action({
  label,
  press,
  primary = false,
}: {
  label: string;
  press: () => void;
  primary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={press}
      style={[s.action, primary && s.primary]}
    >
      <Text style={[s.label, primary && s.white]}>{label}</Text>
    </Pressable>
  );
}

export function ProductDetailsScreen({ navigation, route, addItem }: Details) {
  const { ids, toggle } = useWishlist();
  const product = getProductById(route.params.productId);
  if (!product)
    return (
      <View style={s.body}>
        <Text style={s.title}>Product unavailable</Text>
        <Action label="Go back" press={navigation.goBack} />
      </View>
    );
  const { id, name, pricePaisa, description, reviews, category } = product;
  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;
  function add() {
    if (!product) return;
    addItem(product);
    ToastAndroid.show(name + ' added to cart', ToastAndroid.SHORT);
  }
  return (
    <ScrollView style={s.page} contentContainerStyle={s.body}>
      <Gallery key={id} product={product} />
      <Text style={s.category}>{category}</Text>
      <Text accessibilityRole="header" style={s.title}>
        {name}
      </Text>
      <Text style={s.price}>{money(pricePaisa)}</Text>
      <Text style={s.copy}>{description}</Text>
      <Action primary label="Add to cart" press={add} />
      <Action
        label={ids.includes(id) ? 'Remove from wishlist' : 'Save to wishlist'}
        press={() => toggle(id)}
      />
      <Text accessibilityRole="header" style={s.price}>
        Reviews
      </Text>
      {reviews.length ? (
        <Text style={s.copy}>
          {average.toFixed(1)} / 5 · {reviews.length}{' '}
          {reviews.length === 1 ? 'review' : 'reviews'}
        </Text>
      ) : (
        <Text style={s.copy}>No reviews yet</Text>
      )}
      {reviews.map(review => (
        <View style={s.review} key={review.id}>
          <Text
            accessibilityLabel={review.rating + ' out of 5 stars'}
            style={s.category}
          >
            {'★'.repeat(review.rating)}
            {'☆'.repeat(5 - review.rating)}
          </Text>
          <Text style={s.copy}>{review.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export function WishlistScreen({ navigation }: { navigation: Navigation }) {
  const { ids, toggle } = useWishlist();
  return (
    <ScrollView style={s.page} contentContainerStyle={s.body}>
      <Text accessibilityRole="header" style={s.title}>
        Wishlist
      </Text>
      {!ids.length && (
        <Text style={s.copy}>Save a product to see it here.</Text>
      )}
      {ids.map(id => {
        const item = getProductById(id);
        if (!item) return null;
        return (
          <View key={id} style={s.review}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={'Open ' + item.name}
              onPress={() =>
                navigation.navigate('ProductDetails', { productId: id })
              }
            >
              <Text style={s.price}>{item.name}</Text>
              <Text style={s.copy}>{money(item.pricePaisa)}</Text>
            </Pressable>
            <Action label={'Remove ' + item.name} press={() => toggle(id)} />
          </View>
        );
      })}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  page: { backgroundColor: '#FFFFFF' },
  body: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
    gap: 12,
    paddingBottom: 40,
  },
  title: { fontSize: 28, fontWeight: '800', color: '#171717' },
  category: { fontSize: 16, fontWeight: '600', color: '#244BDB' },
  price: { fontSize: 20, fontWeight: '700', color: '#171717' },
  copy: { fontSize: 16, lineHeight: 24, color: '#525965' },
  action: {
    borderWidth: 1,
    borderColor: '#244BDB',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  primary: { backgroundColor: '#244BDB' },
  label: { fontSize: 16, fontWeight: '600', color: '#244BDB' },
  white: { color: '#FFF' },
  review: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#D8DBE3',
    paddingVertical: 12,
  },
});
