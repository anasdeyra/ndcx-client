
/**
 * customerReferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CustomerReferences {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    referenceNumber?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    referencePartyName?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    travellerReferenceNbr?: string;
}
