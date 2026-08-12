
/**
 * reservation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRRET_21_1_1A`
 */
export interface Reservation7 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    controlNumber?: string;
    /** AMA_EDICodesetType_Length1|xs:string|pattern */
    controlType?: string;
}
