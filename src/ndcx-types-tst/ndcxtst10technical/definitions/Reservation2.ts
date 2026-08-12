
/**
 * reservation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Reservation2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To19|xs:string|minLength,maxLength */
    controlNumber?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    controlType?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
}
