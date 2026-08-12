import { ExpirationDate4 } from "./ExpirationDate4";
import { DiscountLevel4 } from "./DiscountLevel4";
import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * Incentive
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Incentive4 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferCodeID?: string;
    /** ExpirationDate */
    ExpirationDate?: ExpirationDate4;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OfferSubCode?: string;
    /** xs:positiveInteger */
    AvailableUnits?: string;
    /** DiscountLevel */
    DiscountLevel?: DiscountLevel4;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
}
