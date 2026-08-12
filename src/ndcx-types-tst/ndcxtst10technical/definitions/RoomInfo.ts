import { RoomRateIdentifier1 } from "./RoomRateIdentifier1";
import { GuestCountDetails1 } from "./GuestCountDetails1";

/**
 * roomInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RoomInfo {
    /** roomRateIdentifier */
    roomRateIdentifier?: RoomRateIdentifier1;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    bookingCode?: string;
    /** guestCountDetails */
    guestCountDetails?: GuestCountDetails1;
    /** AlphaNumericString_Length1To16|xs:string|minLength,maxLength */
    roomTypeOverride?: string;
}
