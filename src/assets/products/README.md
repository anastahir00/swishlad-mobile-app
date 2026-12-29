# SwishLad sample product images

All eight JPEGs were generated with OpenAI image generation for the SwishLad course project. They illustrate fictional products. No third-party store photographs were used.

Each file is named after its stable product ID. Metro bundles the images through static imports in src/data/products.ts. Render the resolved URL with `<Image source={{uri: product.imageUrl}} />`. Persist product IDs instead of development server URLs.
