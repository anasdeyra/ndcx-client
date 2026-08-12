import { ExpirationDate3 } from "./ExpirationDate3";
import { DiscountLevel3 } from "./DiscountLevel3";
import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * Incentive
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Incentive3 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferCodeID?: string;
    /** ExpirationDate */
    ExpirationDate?: ExpirationDate3;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferSubCode?: string;
    /** xs:positiveInteger */
    AvailableUnits?: string;
    /** DiscountLevel */
    DiscountLevel?: DiscountLevel3;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
}
