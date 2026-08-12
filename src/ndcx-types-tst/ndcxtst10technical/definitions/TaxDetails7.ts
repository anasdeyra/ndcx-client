import { TaxIdentification } from "./TaxIdentification";
import { TaxType } from "./TaxType";

/**
 * taxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface TaxDetails7 {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    taxQualifier?: string;
    /** taxIdentification */
    taxIdentification?: TaxIdentification;
    /** taxType */
    taxType?: TaxType;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxNature?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxExempt?: string;
}
