import React from 'react';
import {
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';
import Renderer, { act } from 'react-test-renderer';
import { mockProducts } from '../../data/products';
import {
  DemoOrderProvider,
  useDemoOrders,
  type CheckoutCart,
} from '../../context/DemoOrderContext';
import { validate } from '../../components/checkout/DeliveryInput';
import { money } from '../../components/checkout/controls';
import { CheckoutScreen } from './CheckoutScreen';
import { ConfirmationScreen } from './ConfirmationScreen';
import { OrderHistoryScreen } from './OrderHistoryScreen';

function sample(): CheckoutCart {
  return {
    items: [
      { product: { ...mockProducts[0] }, quantity: 2 },
      { product: { ...mockProducts[1] }, quantity: 1 },
    ],
    subtotalPaisa: 1050000,
    deliveryPaisa: 0,
    totalPaisa: 1050000,
  };
}
const empty: CheckoutCart = {
  items: [],
  subtotalPaisa: 0,
  totalPaisa: 0,
  deliveryPaisa: 0,
};
let tree: Renderer.ReactTestRenderer;
let state: ReturnType<typeof useDemoOrders>;
const clearCart = jest.fn();
const onConfirmed = jest.fn();
const onShop = jest.fn();
const onBack = jest.fn();
const onViewOrders = jest.fn();
function Observer() {
  state = useDemoOrders();
  return null;
}
function checkout(cart = sample()) {
  return (
    <CheckoutScreen {...{ cart, clearCart, onConfirmed, onShop, onBack }} />
  );
}
const confirmation = (
  <ConfirmationScreen onContinueShopping={onShop} onViewOrders={onViewOrders} />
);
const history = <OrderHistoryScreen onContinueShopping={onShop} />;
async function show(screen: React.ReactElement, key = 'session') {
  const element = (
    <DemoOrderProvider key={key}>
      <Observer />
      {screen}
    </DemoOrderProvider>
  );
  await act(() => {
    tree.update(element);
  });
}
afterEach(async () => {
  await act(() => {
    tree?.unmount();
  });
  jest.restoreAllMocks();
  jest.resetAllMocks();
});
beforeEach(async () => {
  await act(() => {
    tree = Renderer.create(<></>);
  });
});
function texts() {
  return tree.root
    .findAllByType(Text)
    .map(t => React.Children.toArray(t.props.children).join(''));
}
function button(label: string) {
  const result = tree.root
    .findAllByProps({ accessibilityRole: 'button' })
    .find(b => b.props.accessibilityLabel === label);
  if (!result) {
    throw new Error('Missing button ' + label);
  }
  expect(result.props.accessibilityRole).toBe('button');
  return result.props;
}
function input(label: string) {
  const field = tree.root
    .findAllByType(TextInput)
    .find(n => n.props.accessibilityLabel === label);
  if (!field) {
    throw new Error('Missing input ' + label);
  }
  return field.props;
}
const submit = 'Place demo order';
async function press(label = submit) {
  const handler = button(label).onPress;
  await act(() => {
    handler();
  });
}
async function fill(phone = '0300 1234567') {
  await act(() => {
    input('Full name').onChangeText('Demo Customer');
    input('Phone number').onChangeText(phone);
    input('Street address').onChangeText('Example Road');
    input('City').onChangeText('Test City');
  });
}

it.each([
  '03001234567',
  '0300 1234567',
  '0300-1234567',
  '+92 300 1234567',
  '+923001234567',
])('accepts %s', phone => {
  expect(validate('phone', phone)).toBe('');
});
it.each([
  ' ',
  '0300',
  '02001234567',
  '++923001234567',
  '0300a1234567',
  '0300.1234567',
  '030012345678',
])('rejects %s', phone => {
  expect(validate('phone', phone)).toBeTruthy();
});
it('provides accessible errors, preserves valid input and allows correction', async () => {
  await show(checkout());
  expect(input('Phone number').keyboardType).toBe('phone-pad');
  expect(input('Street address').multiline).toBe(true);
  await press();
  expect(texts()).toEqual(
    expect.arrayContaining([
      'Enter your full name.',
      'Enter your phone number.',
      'Enter your street address.',
      'Enter your city.',
    ]),
  );
  await fill('123');
  await act(() => {
    input('City').onChangeText('   ');
  });
  await press();
  expect(input('Phone number').accessibilityHint).toContain('valid mobile');
  expect(input('City').accessibilityHint).toBe('Enter your city.');
  expect(input('Full name').value).toBe('Demo Customer');
  expect(input('Street address').value).toBe('Example Road');
  expect(state.orders).toHaveLength(0);
  expect(clearCart).not.toHaveBeenCalled();
  expect(onConfirmed).not.toHaveBeenCalled();
  await act(() => {
    input('Phone number').onChangeText('+92 300 1234567');
    input('City').onChangeText('Test City');
  });
  expect(input('Phone number').accessibilityHint).toBeUndefined();
  expect(input('Phone number').value).toBe('+92 300 1234567');
  await press();
  expect(state.orders).toHaveLength(1);
});
it('preserves cart on Back and recovers safely from empty screens', async () => {
  await show(checkout());
  await press('Back to cart');
  expect(onBack).toHaveBeenCalledTimes(1);
  await show(checkout(empty));
  expect(texts()).not.toContain(submit);
  await press('Continue shopping');
  await show(confirmation);
  expect(texts()).toContain('No demo order to confirm this session.');
  await press('Continue shopping');
  await show(history);
  expect(texts()).toContain('No orders yet');
  await press('Continue shopping');
  expect(onShop).toHaveBeenCalledTimes(3);
  expect(clearCart).not.toHaveBeenCalled();
  expect(onConfirmed).not.toHaveBeenCalled();
  expect(state.orders).toHaveLength(0);
});
it('records once before clear and navigation, then preserves private independent snapshots', async () => {
  const cart = sample();
  await show(checkout(cart));
  expect(texts()).toEqual(
    expect.arrayContaining([
      'Track Jacket',
      'Core Cap',
      '2 × Rs 4,500',
      'Rs 9,000',
      '1 × Rs 1,500',
      'Rs 1,500',
      'Free',
      'Rs 10,500',
    ]),
  );
  await fill();
  const record = jest.spyOn(state, 'recordOrder');
  const handler = button(submit).onPress;
  await act(() => {
    handler();
    handler();
  });
  expect(record).toHaveBeenCalledTimes(1);
  expect(clearCart).toHaveBeenCalledTimes(1);
  expect(onConfirmed).toHaveBeenCalledTimes(1);
  expect(record.mock.invocationCallOrder[0]).toBeLessThan(
    clearCart.mock.invocationCallOrder[0],
  );
  expect(clearCart.mock.invocationCallOrder[0]).toBeLessThan(
    onConfirmed.mock.invocationCallOrder[0],
  );
  expect(button('Order placed').disabled).toBe(true);
  cart.items[0].product.name = 'Changed';
  cart.items[0].product.pricePaisa = 1;
  cart.items[0].quantity = 9;
  await show(checkout(empty));
  const order = state.orders[0];
  expect(state.orders).toHaveLength(1);
  expect(order).toEqual({
    id: expect.any(String),
    createdAt: expect.any(Number),
    subtotalPaisa: 1050000,
    totalPaisa: 1050000,
    deliveryPaisa: 0,
    items: [
      {
        productId: 'track-jacket',
        name: 'Track Jacket',
        quantity: 2,
        unitPricePaisa: 450000,
      },
      {
        productId: 'core-cap',
        name: 'Core Cap',
        quantity: 1,
        unitPricePaisa: 150000,
      },
    ],
  });
  await show(confirmation);
  const time = new Date(order.createdAt);
  expect(texts()).toEqual(
    expect.arrayContaining([
      order.id,
      time.toLocaleDateString(),
      time.toLocaleTimeString(),
      'Rs 10,500',
    ]),
  );
  await press('Continue shopping');
  await press('View orders');
  expect(onShop).toHaveBeenCalledTimes(1);
  expect(onViewOrders).toHaveBeenCalledTimes(1);
  await show(history);
  expect(texts()).toEqual(
    expect.arrayContaining(['2 × Track Jacket', '1 × Core Cap', 'Rs 10,500']),
  );
});
it('uses updated amounts, preserves paisa and orders same-time checkouts newest first', async () => {
  jest.spyOn(Date, 'now').mockReturnValue(1800000000000);
  await show(checkout());
  await fill();
  await press();
  await show(confirmation);
  const first = state.orders[0];
  await show(checkout());
  await fill();
  await show(
    checkout({
      items: [
        { quantity: 2, product: { ...mockProducts[0], pricePaisa: 10025 } },
      ],
      subtotalPaisa: 20050,
      deliveryPaisa: 0,
      totalPaisa: 20050,
    }),
  );
  expect(money(20050)).toBe('Rs 200.50');
  expect(texts()).toContain('2 × Rs 100.25');
  await press();
  await show(history);
  const [second, previous] = state.orders;
  expect(second.id).not.toBe(first.id);
  expect(previous).toEqual(first);
  expect(second.totalPaisa).toBe(20050);
  expect(tree.root.findByType(FlatList).props.data).toEqual([second, first]);
  expect(texts()).toEqual(expect.arrayContaining(['Rs 200.50', 'Rs 10,500']));
  await show(history, 'new');
  expect(state.orders).toHaveLength(0);
});
it('retains the form after recording fails and supports retry', async () => {
  await show(checkout());
  await fill();
  jest.spyOn(state, 'recordOrder').mockImplementationOnce(() => {
    throw new Error('Private error');
  });
  await press();
  expect(state.orders).toHaveLength(0);
  expect(clearCart).not.toHaveBeenCalled();
  expect(input('City').value).toBe('Test City');
  expect(texts().join(' ')).not.toContain('Private error');
  await press();
  expect(state.orders).toHaveLength(1);
});
it('does not clear a changed cart after a failed clear', async () => {
  clearCart.mockImplementationOnce(() => {
    throw new Error();
  });
  await show(checkout());
  await fill();
  await press();
  expect(onConfirmed).not.toHaveBeenCalled();
  const changed = sample();
  changed.items[0].quantity = 5;
  await show(checkout(changed));
  await press('Retry');
  expect(clearCart).toHaveBeenCalledTimes(1);
  expect(onConfirmed).toHaveBeenCalledTimes(1);
  expect(state.orders).toHaveLength(1);
});
it('resumes at the failed step without repeating successful side effects', async () => {
  clearCart.mockImplementationOnce(() => {
    throw new Error();
  });
  onConfirmed.mockImplementationOnce(() => {
    throw new Error();
  });
  await show(checkout());
  await fill();
  await press();
  await press('Retry');
  await show(checkout(empty));
  await press('Retry');
  expect(clearCart).toHaveBeenCalledTimes(2);
  expect(onConfirmed).toHaveBeenCalledTimes(2);
  expect(state.orders).toHaveLength(1);
});
let mockWidth = 390;
let mockFontScale = 1;
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: () => ({
    width: mockWidth,
    height: 800,
    scale: 1,
    fontScale: mockFontScale,
  }),
}));
it.each([
  [320, 1, 16],
  [390, 1, 16],
  [768, 1, 32],
  [768, 2, 16],
])(
  'keeps a scrollable form with long names at %i dp',
  async (width, fontScale, padding) => {
    mockWidth = width;
    mockFontScale = fontScale;
    const cart = sample();
    cart.items[0].product.name = 'Long product name '.repeat(10);
    await show(checkout(cart));
    const scroll = tree.root.findByType(ScrollView);
    const layout = StyleSheet.flatten(scroll.props.contentContainerStyle);
    expect(layout.width).toBe('100%');
    expect(layout.padding).toBe(padding);
    expect(texts()).toContain(cart.items[0].product.name);
    expect(input('City')).toBeDefined();
    expect(button(submit).disabled).toBe(false);
  },
);
