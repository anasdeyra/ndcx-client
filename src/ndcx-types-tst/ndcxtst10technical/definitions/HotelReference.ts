
/**
 * hotelReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface HotelReference {
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    chainCode?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    cityCode?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    hotelCode?: string;
}
