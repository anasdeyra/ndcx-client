import { TotalAmount2 } from "./TotalAmount2";
import { FareFiledIn1 } from "./FareFiledIn1";
import { Discount3 } from "./Discount3";
import { Surcharges3 } from "./Surcharges3";
import { Taxes6 } from "./Taxes6";
import { TaxExemption4 } from "./TaxExemption4";
import { AwardPricing1 } from "./AwardPricing1";
import { CombinationPricing2 } from "./CombinationPricing2";
import { SegmentReferences1 } from "./SegmentReferences1";
import { Fees3 } from "./Fees3";

/**
 * PriceDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PriceDetail {
    /** TotalAmount */
    TotalAmount?: TotalAmount2;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn1;
    /** Discount */
    Discount?: Discount3;
    /** Surcharges */
    Surcharges?: Surcharges3;
    /** Taxes */
    Taxes?: Taxes6;
    /** TaxExemption */
    TaxExemption?: TaxExemption4;
    /** AwardPricing */
    AwardPricing?: AwardPricing1;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing2;
    /** xs:token */
    OriginDestinationReference?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences1>;
    /** Fees */
    Fees?: Fees3;
}
