import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useDemoOrders } from '../../context/DemoOrderContext';
import {
  Action,
  Detail,
  money,
  Page,
  styles as s,
} from '../../components/checkout/controls';

export function ConfirmationScreen({
  onContinueShopping,
  onViewOrders,
}: {
  onContinueShopping: () => void;
  onViewOrders: () => void;
}) {
  const { orders } = useDemoOrders();
  const order = orders[0];
  return (
    <Page>
      <ScrollView contentContainerStyle={s.content}>
        {order ? (
          <>
            <View style={s.hero}>
              <Text accessible={false} style={s.check}>
                ✓
              </Text>
              <Text
                accessibilityRole="header"
                style={[s.title, s.center, s.white]}
              >
                Demo order placed!
              </Text>
              <Text style={[s.body, s.center, s.white]}>
                No payment was taken and no real order was placed.
              </Text>
            </View>
            <View style={s.panel}>
              <Detail label="Order ID" value={order.id} />
              {order.items.map(item => (
                <Detail
                  key={item.productId}
                  label={item.quantity + ' × ' + item.name}
                  value={money(item.quantity * item.unitPricePaisa)}
                />
              ))}
              <Detail
                label="Date"
                value={new Date(order.createdAt).toLocaleDateString()}
              />
              <Detail
                label="Time"
                value={new Date(order.createdAt).toLocaleTimeString()}
              />
              <Detail total label="Total" value={money(order.totalPaisa)} />
            </View>
          </>
        ) : (
          <Text style={s.heading}>No demo order to confirm this session.</Text>
        )}
        <View style={s.group}>
          <Action title="Continue shopping" onPress={onContinueShopping} />
          {order && (
            <Action title="View orders" secondary onPress={onViewOrders} />
          )}
        </View>
      </ScrollView>
    </Page>
  );
}
