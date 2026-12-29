import React from 'react';
import { FlatList, Image, Text, ToastAndroid } from 'react-native';
import Renderer, { act } from 'react-test-renderer';
import { mockProducts } from '../../data/products';
import { HomeScreen } from './HomeScreen';
import { ProductCard } from '../../components/common/ProductCard';

let mockWidth = 320;
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  default: () => ({ width: mockWidth, height: 800, scale: 1, fontScale: 1 }),
  __esModule: true,
}));
const mockAdd = jest.fn();
let mockCount = 0;
jest.mock(
  '../../context/CartContext',
  () => ({
    useCart: () => ({ addItem: mockAdd, itemCount: mockCount }),
  }),
  { virtual: true },
);

const navigate = jest.fn();
let tree: Renderer.ReactTestRenderer;
const home = <HomeScreen navigation={{ navigate }} />;
async function render(element: React.ReactElement) {
  await act(() => {
    tree = Renderer.create(element);
  });
}
afterEach(async () => {
  await act(() => tree?.unmount());
  jest.restoreAllMocks();
  jest.clearAllMocks();
  mockCount = 0;
});

it.each([
  [320, 148],
  [768, 356],
])('fits two columns at %i dp', async (width, expected) => {
  mockWidth = width;
  await render(home);
  const list = tree.root.findByType(FlatList);
  expect(list.props.numColumns).toBe(2);
  expect(list.props.data).toEqual(mockProducts);
  expect(list.props.keyExtractor(mockProducts[0])).toBe('track-jacket');
  expect(
    list.props.renderItem({ item: mockProducts[0] }).props.style.width,
  ).toBe(expected);
  expect(tree.root.findAllByType(ProductCard)).toHaveLength(8);
});

it('adds without navigating and displays cart count and feedback', async () => {
  const toast = jest.spyOn(ToastAndroid, 'show').mockImplementation(() => {});
  await render(home);
  function press(label: string) {
    const button = tree.root
      .findAllByProps({ accessibilityRole: 'button' })
      .find(p => p.props.accessibilityLabel === label);
    expect(button).toBeDefined();
    button?.props.onPress();
  }
  press('Add Track Jacket to cart');
  expect(mockAdd).toHaveBeenCalledWith(mockProducts[0]);
  expect(navigate).not.toHaveBeenCalled();
  expect(toast).toHaveBeenCalledWith(
    'Track Jacket added to cart',
    ToastAndroid.SHORT,
  );
  mockCount = 1;
  await act(() => tree.update(<HomeScreen navigation={{ navigate }} />));
  press('Cart, 1 item');
  press('Account');
  press('Track Jacket, Rs 4,500');
  expect(navigate.mock.calls).toEqual([
    ['Cart'],
    ['Account'],
    ['ProductDetails', { productId: 'track-jacket' }],
  ]);
});

it('limits long names and handles broken and absent images', async () => {
  const name = 'Long sleeve striped cotton shirt with a button-down collar';
  const card = (imageUrl: string) => (
    <ProductCard
      product={{ ...mockProducts[0], imageUrl, name }}
      onOpen={navigate}
      onAdd={mockAdd}
    />
  );
  await render(card('broken.jpg'));
  expect(tree.root.findByProps({ children: name }).props.numberOfLines).toBe(2);
  await act(() => tree.root.findByType(Image).props.onError());
  const fallback = () =>
    tree.root
      .findAllByType(Text)
      .some(t => t.props.children === 'Image unavailable');
  expect(fallback()).toBe(true);
  await act(() => tree.update(card('')));
  expect(fallback()).toBe(true);
});
