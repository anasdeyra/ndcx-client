
/**
 * rpInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface RpInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** NumericInteger_Length1To12|xs:integer|pattern */
    referenceNumber?: string;
}
