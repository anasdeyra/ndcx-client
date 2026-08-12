import { ExpirationDate2 } from "./ExpirationDate2";
import { DiscountLevel2 } from "./DiscountLevel2";
import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * Incentive
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Incentive2 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferCodeID?: string;
    /** ExpirationDate */
    ExpirationDate?: ExpirationDate2;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferSubCode?: string;
    /** xs:positiveInteger */
    AvailableUnits?: string;
    /** DiscountLevel */
    DiscountLevel?: DiscountLevel2;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
}
