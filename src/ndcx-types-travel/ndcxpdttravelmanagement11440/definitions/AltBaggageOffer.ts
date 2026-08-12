import { TotalPrice3 } from "./TotalPrice3";
import { BagDetails3 } from "./BagDetails3";
import { Associations4 } from "./Associations4";

/**
 * AltBaggageOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AltBaggageOffer {
    /** TotalPrice */
    TotalPrice?: TotalPrice3;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    ValidatingCarrier?: string;
    /** BagDetails */
    BagDetails?: BagDetails3;
    /** Associations */
    Associations?: Associations4;
}
