import { ExpirationDate1 } from "./ExpirationDate1";
import { DiscountLevel1 } from "./DiscountLevel1";
import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * Incentive
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Incentive1 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferCodeID?: string;
    /** ExpirationDate */
    ExpirationDate?: ExpirationDate1;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferSubCode?: string;
    /** xs:positiveInteger */
    AvailableUnits?: string;
    /** DiscountLevel */
    DiscountLevel?: DiscountLevel1;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
}
