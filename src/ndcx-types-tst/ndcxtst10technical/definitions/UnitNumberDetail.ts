
/**
 * unitNumberDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface UnitNumberDetail {
    /** NumericInteger_Length1To6|xs:integer|pattern */
    numberOfUnits?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeOfUnit?: string;
}
