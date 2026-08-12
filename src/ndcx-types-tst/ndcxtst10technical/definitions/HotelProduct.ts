import { Property } from "./Property";
import { HotelRoom } from "./HotelRoom";
import { Negotiated } from "./Negotiated";
import { OtherHotelInfo } from "./OtherHotelInfo";

/**
 * hotelProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface HotelProduct {
    /** property */
    property?: Property;
    /** hotelRoom */
    hotelRoom?: HotelRoom;
    /** negotiated[] */
    negotiated?: Array<Negotiated>;
    /** otherHotelInfo */
    otherHotelInfo?: OtherHotelInfo;
}
