
/**
 * cabinInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CabinInfo {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    service?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    cabin?: Array<string>;
}
