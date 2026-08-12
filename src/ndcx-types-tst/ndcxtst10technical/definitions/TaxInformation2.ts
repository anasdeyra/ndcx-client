import { TaxDetails6 } from "./TaxDetails6";

/**
 * taxInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface TaxInformation2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** taxDetails */
    taxDetails?: TaxDetails6;
}
