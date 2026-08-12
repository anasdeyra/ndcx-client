import { SeatRequest } from "./SeatRequest";
import { RailSeatReferenceInformation } from "./RailSeatReferenceInformation";
import { RailSeatPreferences } from "./RailSeatPreferences";

/**
 * seatGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface SeatGroup {
    /** seatRequest */
    seatRequest?: SeatRequest;
    /** railSeatReferenceInformation[] */
    railSeatReferenceInformation?: Array<RailSeatReferenceInformation>;
    /** railSeatPreferences */
    railSeatPreferences?: RailSeatPreferences;
}
