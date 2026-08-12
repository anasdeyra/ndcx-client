import { TaxDetails5 } from "./TaxDetails5";

/**
 * taxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TaxDetails4 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** taxDetails */
    taxDetails?: TaxDetails5;
}
