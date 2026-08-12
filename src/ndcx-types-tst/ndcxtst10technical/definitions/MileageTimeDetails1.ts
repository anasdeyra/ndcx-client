
/**
 * mileageTimeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MileageTimeDetails1 {
    /** NumericInteger_Length1To18|xs:integer|pattern */
    flightLegMileage?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitQualifier?: string;
}
