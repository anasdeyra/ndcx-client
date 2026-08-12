import { TaxDetail } from "./TaxDetail";

/**
 * taxInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TaxInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    withholdTaxSurcharge?: string;
    /** taxDetail[] */
    taxDetail?: Array<TaxDetail>;
}
