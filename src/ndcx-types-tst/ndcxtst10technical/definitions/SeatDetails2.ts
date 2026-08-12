
/**
 * seatDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SeatDetails2 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    seatNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    measureUnitQualifier?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    crossRef?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    seatCharacteristics?: Array<string>;
}
