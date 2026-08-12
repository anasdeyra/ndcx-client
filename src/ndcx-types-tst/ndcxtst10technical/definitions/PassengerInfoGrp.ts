import { PassengerReference } from "./PassengerReference";
import { PsgDetailsInfo } from "./PsgDetailsInfo";

/**
 * passengerInfoGrp
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PassengerInfoGrp {
    /** passengerReference */
    passengerReference?: PassengerReference;
    /** psgDetailsInfo[] */
    psgDetailsInfo?: Array<PsgDetailsInfo>;
}
