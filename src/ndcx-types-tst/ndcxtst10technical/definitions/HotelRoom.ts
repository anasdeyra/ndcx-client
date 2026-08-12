
/**
 * hotelRoom
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface HotelRoom {
    /** NumericInteger_Length1To1|xs:integer|pattern */
    occupancy?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    typeCode?: string;
}
