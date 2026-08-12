
/**
 * reservation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Reservation1 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    controlNumber?: string;
    /** AMA_EDICodesetType_Length1|xs:string|pattern */
    controlType?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    date?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    time?: string;
}
