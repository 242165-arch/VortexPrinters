import products from './products.json';

const withBase = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;

export const catalog = products.map((product) => ({
  ...product,
  image: withBase(product.image),
}));

export const featuredSlugs = ['custom-fidget', 'gaming-mouse-shell', 'device-stand'];

export const processSteps = [
  {
    title: 'Signal',
    body: 'Send a rough idea, a sketch, or a reference stack. We translate loose direction into something printable.',
  },
  {
    title: 'Shape',
    body: 'We refine dimensions, surfaces, and structural choices so the object feels right before it exists.',
  },
  {
    title: 'Print',
    body: 'Small-batch production, prototype passes, and polished final pieces move through the same quality bar.',
  },
];
