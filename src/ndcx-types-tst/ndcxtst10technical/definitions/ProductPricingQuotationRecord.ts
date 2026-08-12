import { PricingRecordId } from "./PricingRecordId";
import { ReferenceForPassenger } from "./ReferenceForPassenger";
import { PtcDiscountCode } from "./PtcDiscountCode";
import { FortknoxIds } from "./FortknoxIds";
import { DocumentDetailsGroup } from "./DocumentDetailsGroup";

/**
 * productPricingQuotationRecord
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProductPricingQuotationRecord {
    /** pricingRecordId */
    pricingRecordId?: PricingRecordId;
    /** passengerTattoos[] */
    passengerTattoos?: Array<ReferenceForPassenger>;
    /** ptcDiscountCode[] */
    ptcDiscountCode?: Array<PtcDiscountCode>;
    /** fareIds[] */
    fareIds?: Array<FortknoxIds>;
    /** documentDetailsGroup */
    documentDetailsGroup?: DocumentDetailsGroup;
}
