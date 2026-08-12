
/**
 * seatConfiguration
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SeatConfiguration1 {
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    seatSpace?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    coachType?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    seatEquipment?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    seatPosition?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    seatDirection?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    seatDeck?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    specialPassengerType?: Array<string>;
}
