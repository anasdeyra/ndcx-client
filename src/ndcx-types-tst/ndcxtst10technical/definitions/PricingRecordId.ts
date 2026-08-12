import { IdSection1 } from "./IdSection1";

/**
 * pricingRecordId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PricingRecordId {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceType?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    uniqueReference?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    actionCategory?: string;
    /** idSection[] */
    idSection?: Array<IdSection1>;
}
