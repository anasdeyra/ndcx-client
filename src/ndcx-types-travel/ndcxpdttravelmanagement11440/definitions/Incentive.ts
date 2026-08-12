import { ExpirationDate } from "./ExpirationDate";
import { DiscountLevel } from "./DiscountLevel";
import { AugmentationPoint } from "./AugmentationPoint";

/**
 * Incentive
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Incentive {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    OfferCodeID?: string;
    /** ExpirationDate */
    ExpirationDate?: ExpirationDate;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    OfferSubCode?: string;
    /** xsd:positiveInteger */
    AvailableUnits?: string;
    /** DiscountLevel */
    DiscountLevel?: DiscountLevel;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
}
