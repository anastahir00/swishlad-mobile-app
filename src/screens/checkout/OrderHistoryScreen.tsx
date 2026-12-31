import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { useDemoOrders } from '../../context/DemoOrderContext';
import { getProductById } from '../../data/products';
import { Image } from 'react-native';
import {
  Action,
  Detail,
  money,
  Page,
  styles as s,
} from '../../components/checkout/controls';

export function OrderHistoryScreen({
  onContinueShopping,
}: {
  onContinueShopping: () => void;
}) {
  const { orders } = useDemoOrders();
  return (
    <Page>
      <FlatList
        data={orders}
        keyExtractor={order => order.id}
        contentContainerStyle={s.content}
        ListHeaderComponent={
          orders.length ? (
            <View style={s.banner}>
              <Text style={s.eyebrow}>THIS SESSION</Text>
              <Text style={s.amount}>
                {orders.length} {orders.length === 1 ? 'order' : 'orders'}
              </Text>
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View style={s.group}>
            <Text style={s.title}>No orders yet</Text>
            <Text style={s.body}>
              Demo orders from this session will appear here.
            </Text>
            <Action title="Continue shopping" onPress={onContinueShopping} />
          </View>
        }
        renderItem={({ item: order }) => (
          <View style={s.panel}>
            <View style={s.compact}>
              <View style={s.row}>
                <Text accessibilityRole="header" style={s.heading}>
                  {order.id}
                </Text>
                <Text style={s.badge}>Demo order</Text>
              </View>
              <Text style={s.hint}>
                {new Date(order.createdAt).toLocaleString()}
              </Text>
            </View>
            {order.items.map(item => {
              const uri = getProductById(item.productId)?.imageUrl;
              return (
                <View key={item.productId} style={s.line}>
                  {!!uri && <Image source={{ uri }} style={s.photo} />}
                  <View style={s.grow}>
                    <Text style={s.label}>
                      {item.quantity} × {item.name}
                    </Text>
                    <Text style={s.hint}>
                      {money(item.unitPricePaisa)} each
                    </Text>
                  </View>
                </View>
              );
            })}
            <Detail total label="Total" value={money(order.totalPaisa)} />
          </View>
        )}
      />
    </Page>
  );
}
