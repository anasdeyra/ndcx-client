import { HotelReference } from "./HotelReference";

/**
 * hotelPropertyInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface HotelPropertyInfo {
    /** hotelReference */
    hotelReference?: HotelReference;
    /** AlphaNumericString_Length1To40|xs:string|minLength,maxLength */
    hotelName?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    fireSafetyIndicator?: string;
}
