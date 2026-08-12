import { PricingRecordData } from "./PricingRecordData";
import { ProductPricingQuotationRecord } from "./ProductPricingQuotationRecord";

/** pricingRecordGroup */
export interface PricingRecordGroup {
    /** pricingRecordData */
    pricingRecordData?: PricingRecordData;
    /** productPricingQuotationRecord[] */
    productPricingQuotationRecord?: Array<ProductPricingQuotationRecord>;
}
