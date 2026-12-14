import { PRODUCTS } from "@/module/products";
import { StorefrontGlue } from "./_glue/StorefrontGlue";

export default function Home() {
  return <StorefrontGlue products={PRODUCTS} />;
}
