import { TaxDetails2 } from "./TaxDetails2";

/**
 * taxInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TaxInformation1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** taxDetails */
    taxDetails?: TaxDetails2;
}
