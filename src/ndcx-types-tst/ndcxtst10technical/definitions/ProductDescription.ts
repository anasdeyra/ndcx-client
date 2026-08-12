import { Product3 } from "./Product3";
import { ProductRestriction } from "./ProductRestriction";

/** productDescription */
export interface ProductDescription {
    /** product */
    product?: Product3;
    /** productRestriction[] */
    productRestriction?: Array<ProductRestriction>;
}
