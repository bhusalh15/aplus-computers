export type ProductImageOption = {
  src: string;
  name: string;
  category: string;
  alt: string;
};

export const productImageLibrary: ProductImageOption[] = [
  {
    src: "/images/products/demo-laptop.svg",
    name: "Silver Pro Laptop",
    category: "Laptops",
    alt: "Silver laptop open on a pale studio background",
  },
  {
    src: "/images/products/demo-desktop-pc.svg",
    name: "Blueglass Gaming PC",
    category: "Desktop PCs",
    alt: "Black desktop gaming PC with subtle blue lighting",
  },
  {
    src: "/images/products/demo-graphics-card.svg",
    name: "Triple-fan Graphics Card",
    category: "Components",
    alt: "Black graphics card with three cooling fans",
  },
  {
    src: "/images/products/demo-headphones.svg",
    name: "Graphite Wireless Headphones",
    category: "Peripherals",
    alt: "Graphite over-ear wireless headphones",
  },
];
