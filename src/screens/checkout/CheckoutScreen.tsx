import React, { useRef, useState } from 'react';
import {
  ScrollView,
  Image,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  Action,
  Page,
  money,
  styles as s,
} from '../../components/checkout/controls';
import {
  DeliveryInput,
  fields,
  validate,
  type Field,
} from '../../components/checkout/DeliveryInput';
import { OrderSummary } from '../../components/checkout/OrderSummary';
import {
  useDemoOrders,
  type CheckoutCart,
  type DemoOrder,
} from '../../context/DemoOrderContext';

export type CheckoutProps = {
  cart: CheckoutCart;
  clearCart: () => void;
  onConfirmed: () => void;
  onBack: () => void;
  onShop: () => void;
};

const blank = { name: '', phone: '', address: '', city: '' };
type Step = 'form' | 'clear' | 'confirm' | 'done';

function unchanged(order: DemoOrder, cart: CheckoutCart) {
  return (
    order.items.length === cart.items.length &&
    order.items.every((item, index) => {
      const current = cart.items[index];
      return (
        current &&
        current.product.id === item.productId &&
        current.quantity === item.quantity &&
        current.product.pricePaisa === item.unitPricePaisa
      );
    })
  );
}

export function CheckoutScreen({
  cart,
  clearCart,
  onConfirmed,
  onBack,
  onShop,
}: CheckoutProps) {
  const demoOrders = useDemoOrders();
  const { width, fontScale } = useWindowDimensions();
  const wide = width / fontScale >= 600;
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const inputs = useRef<
    Partial<Record<Field, React.ComponentRef<typeof TextInput> | null>>
  >({});
  const [step, setStep] = useState<Step>('form');
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const saved = useRef<DemoOrder | null>(null);

  function submit() {
    if (busy.current || step === 'done') {
      return;
    }
    if (!saved.current) {
      if (!cart.items.length) {
        return;
      }
      const next: Partial<Record<Field, string>> = {};
      fields.forEach(field => {
        next[field] = validate(field, values[field]);
      });
      setErrors(next);
      const first = fields.find(field => next[field]);
      if (first) {
        inputs.current[first]?.focus();
        return;
      }
    }

    // Keep the guard through success. A retry resumes at the failed callback.
    busy.current = true;
    let pending = step;
    try {
      if (!saved.current) {
        saved.current = demoOrders.recordOrder(cart);
        setValues(blank);
        pending = 'clear';
      }
      if (pending === 'clear') {
        if (unchanged(saved.current, cart)) {
          clearCart();
        }
        pending = 'confirm';
      }
      onConfirmed();
      setStep('done');
    } catch {
      setStep(pending);
      setFailed(true);
      busy.current = false;
    }
  }

  if (step !== 'form') {
    return (
      <Page>
        <ScrollView contentContainerStyle={s.content}>
          <Text style={s.heading}>Demo order saved</Text>
          {step === 'done' ? (
            <Action title="Order placed" disabled onPress={submit} />
          ) : (
            <>
              <Text accessibilityLiveRegion="polite" style={s.error}>
                {step === 'clear'
                  ? 'Could not clear the cart. Retry to finish checkout.'
                  : 'Could not open confirmation. Try again.'}
              </Text>
              <Action title="Retry" onPress={submit} />
            </>
          )}
        </ScrollView>
      </Page>
    );
  }

  if (!cart.items.length) {
    return (
      <Page>
        <View style={s.content}>
          <Text style={s.title}>Your cart is empty</Text>
          <Text style={s.body}>Add an item before checking out.</Text>
          <Action title="Continue shopping" onPress={onShop} />
        </View>
      </Page>
    );
  }

  return (
    <Page>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[s.content, wide && s.wide]}
      >
        <View style={s.banner}>
          <View style={s.row}>
            <Text style={s.eyebrow}>ORDER TOTAL</Text>
            <Text style={s.white}>
              {count} {count === 1 ? 'item' : 'items'}
            </Text>
          </View>
          <View style={s.row}>
            <Text style={s.amount}>{money(cart.totalPaisa)}</Text>
            <View style={s.stack}>
              {cart.items
                .filter(item => item.product.imageUrl)
                .slice(0, 3)
                .map(({ product }) => (
                  <Image
                    key={product.id}
                    accessible={false}
                    source={{ uri: product.imageUrl }}
                    style={s.mini}
                  />
                ))}
            </View>
          </View>
          <Text style={s.white}>
            {cart.deliveryPaisa
              ? money(cart.deliveryPaisa) + ' delivery'
              : 'Free delivery'}{' '}
            · Demo checkout
          </Text>
        </View>
        <View style={s.panel}>
          <Text accessibilityRole="header" style={s.heading}>
            Delivery details
          </Text>
          {fields.map((field, index) => {
            const next = fields[index + 1];
            return (
              <DeliveryInput
                key={field}
                field={field}
                value={values[field]}
                error={errors[field]}
                inputRef={input => {
                  inputs.current[field] = input;
                }}
                onNext={
                  next && field !== 'address'
                    ? () => inputs.current[next]?.focus()
                    : undefined
                }
                onChangeText={text => {
                  setValues(previous => ({ ...previous, [field]: text }));
                  if (errors[field]) {
                    setErrors(previous => ({
                      ...previous,
                      [field]: validate(field, text),
                    }));
                  }
                }}
              />
            );
          })}
        </View>
        <OrderSummary cart={cart} />
        <View style={s.group}>
          <Text style={s.note}>
            This is a demo order. No payment will be taken and no real order
            will be placed.
          </Text>
          {failed && (
            <Text accessibilityLiveRegion="polite" style={s.error}>
              Could not save your order. Please try again.
            </Text>
          )}
          <Action title="Place demo order" onPress={submit} />
          <Action title="Back to cart" secondary onPress={onBack} />
        </View>
      </ScrollView>
    </Page>
  );
}
