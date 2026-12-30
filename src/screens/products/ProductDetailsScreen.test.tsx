import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { ToastAndroid, Text } from 'react-native';
import { ProductDetailsScreen, WishlistScreen } from './ProductDetailsScreen';
import { WishlistProvider } from './WishlistProvider';
import { mockProducts } from '../../data/products';

// Jest returns testUri for bundled JPEGs instead of a native image URI.
jest.mock('../../data/products', () => {
  const actual = jest.requireActual('../../data/products');
  return {
    ...actual,
    getProductById: (id: string) => {
      const product = actual.getProductById(id);
      return product && { ...product, imageUrl: 'asset://' + id };
    },
  };
});
const navigation = { navigate: jest.fn(), goBack: jest.fn() };
const addItem = jest.fn();
let tree: Renderer.ReactTestRenderer;
async function show(productId: string) {
  await act(() => {
    tree = Renderer.create(
      <WishlistProvider>
        <ProductDetailsScreen
          route={{ params: { productId } }}
          navigation={navigation}
          addItem={addItem}
        />
        <WishlistScreen navigation={navigation} />
      </WishlistProvider>,
    );
  });
}
async function tap(accessibilityLabel: string) {
  await act(() => {
    tree.root.findByProps({ accessibilityLabel }).props.onPress();
  });
}
function has(text: string) {
  return tree.root.findAllByType(Text).some(t => t.props.children === text);
}
afterEach(async () => {
  await act(() => tree.unmount());
  jest.restoreAllMocks();
  jest.clearAllMocks();
});

it('shows the jacket gallery, reviews, saved items and cart action', async () => {
  const toast = jest.spyOn(ToastAndroid, 'show').mockImplementation(() => {});
  await show('track-jacket');
  expect(has('Rs 4,500')).toBe(true);
  expect(has(mockProducts[0].reviews[0].text)).toBe(true);
  await tap('Fabric detail');
  expect(
    tree.root.findByProps({ accessibilityLabel: 'Fabric detail' }).props
      .accessibilityState.selected,
  ).toBe(true);
  await tap('Full view');
  await tap('Save to wishlist');
  await tap('Remove from wishlist');
  await tap('Save to wishlist');
  await tap('Open Track Jacket');
  expect(navigation.navigate).toHaveBeenCalledWith('ProductDetails', {
    productId: 'track-jacket',
  });
  await tap('Remove Track Jacket');
  expect(has('Save a product to see it here.')).toBe(true);
  await tap('Add to cart');
  expect(addItem).toHaveBeenCalledWith(
    expect.objectContaining({ id: mockProducts[0].id }),
  );
  expect(toast).toHaveBeenCalled();
});
it('handles a single image with no reviews', async () => {
  await show('core-cap');
  expect(has('No reviews yet')).toBe(true);
  expect(has('Fabric detail')).toBe(false);
});
it('offers a safe return for unknown IDs', async () => {
  await show('missing');
  await tap('Go back');
  expect(navigation.goBack).toHaveBeenCalled();
  expect(addItem).not.toHaveBeenCalled();
});
