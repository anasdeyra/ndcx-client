import { ProductReferences } from "./ProductReferences";
import { FareContextDetails } from "./FareContextDetails";

/** specificProductDetails */
export interface SpecificProductDetails {
    /** productReferences */
    productReferences?: ProductReferences;
    /** fareContextDetails[] */
    fareContextDetails?: Array<FareContextDetails>;
}
