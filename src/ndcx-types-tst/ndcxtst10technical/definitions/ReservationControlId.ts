
/**
 * reservationControlId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ReservationControlId {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    tourOperatorCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    reservationControlNumberQual?: string;
    /** AlphaNumericString_Length1To32|xs:string|minLength,maxLength */
    reservationControlNumber?: string;
}
