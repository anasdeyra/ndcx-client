import { FreetextDetail } from "./FreetextDetail";

/**
 * freetextItinerary
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FreetextItinerary {
    /** freetextDetail */
    freetextDetail?: FreetextDetail;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    longFreetext?: string;
}
