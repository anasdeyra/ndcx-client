import { CarrierFee } from "./CarrierFee";
import { FeeDescription } from "./FeeDescription";
import { TotalFare } from "./TotalFare";
import { FeeTax } from "./FeeTax";
import { VatPropertiesGroup } from "./VatPropertiesGroup";

/**
 * airlineServiceFeeGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AirlineServiceFeeGroup {
    /** carrierFee */
    carrierFee?: CarrierFee;
    /** feeDescription */
    feeDescription?: FeeDescription;
    /** feeAmount */
    feeAmount?: TotalFare;
    /** feeTax[] */
    feeTax?: Array<FeeTax>;
    /** vatPropertiesGroup */
    vatPropertiesGroup?: VatPropertiesGroup;
}
