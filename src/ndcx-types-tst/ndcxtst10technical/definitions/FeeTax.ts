import { TaxDetails3 } from "./TaxDetails3";

/**
 * feeTax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FeeTax {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** taxDetails */
    taxDetails?: TaxDetails3;
}
