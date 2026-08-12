
/**
 * travellerNameInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TravellerNameInfo1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    quantity?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    otherType?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    infantIndicator?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    travellerIdentificationCode?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    age?: string;
}
