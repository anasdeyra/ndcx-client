import { FeeTaxDetails } from "./FeeTaxDetails";

/**
 * feeTax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FeeTax1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** feeTaxDetails[] */
    feeTaxDetails?: Array<FeeTaxDetails>;
}
