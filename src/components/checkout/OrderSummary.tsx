import React from 'react';
import { Image, Text, View } from 'react-native';
import type { CheckoutCart } from '../../context/DemoOrderContext';
import { Detail, money, styles as s } from './controls';

export function OrderSummary({ cart }: { cart: CheckoutCart }) {
  return (
    <View style={s.panel}>
      <Text accessibilityRole="header" style={s.heading}>
        Order summary
      </Text>
      {cart.items.map(({ product, quantity }) => (
        <View key={product.id} style={s.line}>
          {!!product.imageUrl && (
            <Image style={s.photo} source={{ uri: product.imageUrl }} />
          )}
          <View style={s.grow}>
            <Text style={s.label}>{product.name}</Text>
            <Detail
              label={quantity + ' × ' + money(product.pricePaisa)}
              value={money(quantity * product.pricePaisa)}
            />
          </View>
        </View>
      ))}
      <View style={[s.group, s.rule]}>
        <Detail label="Subtotal" value={money(cart.subtotalPaisa)} />
        <Detail
          label="Delivery"
          value={cart.deliveryPaisa ? money(cart.deliveryPaisa) : 'Free'}
        />
        <Detail total label="Total" value={money(cart.totalPaisa)} />
      </View>
    </View>
  );
}
