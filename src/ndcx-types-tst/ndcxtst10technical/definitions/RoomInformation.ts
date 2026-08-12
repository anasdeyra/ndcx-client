import { RoomRateIdentifier } from "./RoomRateIdentifier";
import { GuestCountDetails } from "./GuestCountDetails";

/**
 * roomInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RoomInformation {
    /** roomRateIdentifier */
    roomRateIdentifier?: RoomRateIdentifier;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    bookingCode?: string;
    /** guestCountDetails */
    guestCountDetails?: GuestCountDetails;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    roomTypeOverride?: string;
}
