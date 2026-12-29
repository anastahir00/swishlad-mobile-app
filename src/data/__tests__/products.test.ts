import { getProductById, mockProducts } from '../products';

// The React Native Jest preset represents bundled images as {testUri}.
jest.mock('react-native', () => ({
  Image: {
    resolveAssetSource: (asset: { testUri: string }) => ({
      uri: asset.testUri,
    }),
  },
}));

describe('sample catalog', () => {
  it('has unique IDs and covers three categories and both review states', () => {
    expect(mockProducts.length).toBeGreaterThanOrEqual(8);
    expect(new Set(mockProducts.map(p => p.id)).size).toBe(mockProducts.length);
    expect(
      new Set(mockProducts.map(p => p.category)).size,
    ).toBeGreaterThanOrEqual(3);
    expect(mockProducts.some(p => p.reviews.length > 0)).toBe(true);
    expect(mockProducts.some(p => p.reviews.length === 0)).toBe(true);
  });

  it.each(mockProducts)(
    'checks prices, images and ratings for $id',
    product => {
      expect(product.id.trim()).not.toBe('');
      expect(Number.isSafeInteger(product.pricePaisa)).toBe(true);
      expect(product.pricePaisa).toBeGreaterThan(0);
      expect(product.imageUrl.endsWith('/' + product.id + '.jpg')).toBe(true);
      for (const review of product.reviews) {
        expect(Number.isInteger(review.rating)).toBe(true);
        expect(review.rating).toBeGreaterThanOrEqual(1);
        expect(review.rating).toBeLessThanOrEqual(5);
      }
    },
  );

  it('finds the sample jacket by ID with its price in paisa', () => {
    expect(getProductById('track-jacket')).toMatchObject({
      name: 'Track Jacket',
      pricePaisa: 450000,
    });
  });

  it('returns undefined for an unknown ID', () => {
    expect(getProductById('missing-product')).toBeUndefined();
  });
});
