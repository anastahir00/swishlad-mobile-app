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
const navigate = jest.fn();
let tree: Renderer.ReactTestRenderer;
const home = (
  <HomeScreen addItem={mockAdd} itemCount={0} navigation={{ navigate }} />
);
async function render(element: React.ReactElement) {
  await act(() => {
    tree = Renderer.create(element);
  });
}
afterEach(async () => {
  await act(() => tree?.unmount());
  jest.restoreAllMocks();
  jest.clearAllMocks();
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

  await act(() =>
    tree.update(
      <HomeScreen addItem={mockAdd} itemCount={1} navigation={{ navigate }} />,
    ),
  );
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
it('combines search with categories, price and ordering then resets', async () => {
  await render(home);
  const list = () => tree.root.findByType(FlatList).props.data;
  async function select(label: string) {
    await act(() => {
      tree.root.findByProps({ accessibilityLabel: label }).props.onPress();
    });
  }
  const before = mockProducts.map(p => p.id);
  await select('Price ↓');
  expect(list()[0].pricePaisa).toBe(520000);
  await select('Price ↑');
  expect(list()[0].pricePaisa).toBe(125000);
  await select('Accessories');
  await select('Under Rs 2,000');
  await act(() => {
    tree.root
      .findByProps({ accessibilityLabel: 'Search products' })
      .props.onChangeText(' CAP ');
  });
  expect(list()).toEqual([mockProducts[1]]);
  await select('Outerwear');
  expect(list()).toHaveLength(0);
  await select('Clear search');
  await select('Reset all');
  expect(list().map((p: (typeof mockProducts)[number]) => p.id)).toEqual(
    before,
  );
});
