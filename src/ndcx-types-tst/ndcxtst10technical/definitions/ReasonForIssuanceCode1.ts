
/**
 * reasonForIssuanceCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ReasonForIssuanceCode1 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    itemNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    specialCondition?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    otherSpecialCondition?: string;
}
