
/**
 * seatDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SeatDetails3 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    seatNumber?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    seatCharacteristic?: Array<string>;
}
