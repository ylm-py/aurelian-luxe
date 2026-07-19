import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/types";

interface ProductDetailsAccordionProps {
  product: Product;
}

/** "Product Details / Shipping & Returns / Certification" accordion shown
 * under the buy box on the product detail page. */
export function ProductDetailsAccordion({ product }: ProductDetailsAccordionProps) {
  return (
    <Accordion type="multiple" defaultValue={["details"]}>
      <AccordionItem value="details">
        <AccordionTrigger>Product Details</AccordionTrigger>
        <AccordionContent>
          <ul className="list-disc space-y-1.5 pl-4">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping &amp; Returns</AccordionTrigger>
        <AccordionContent>{product.shippingInfo}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="certification">
        <AccordionTrigger>Certification</AccordionTrigger>
        <AccordionContent>{product.certificationInfo}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
