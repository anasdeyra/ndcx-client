
/**
 * cabinId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CabinId {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    cabinQualifier?: string;
    /** AlphaString_Length0To1|xs:string|minLength,maxLength */
    cabin?: Array<string>;
}
