import { TotalPrice5 } from "./TotalPrice5";
import { Service8 } from "./Service8";
import { Eligibility2 } from "./Eligibility2";

/**
 * ALaCarteOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ALaCarteOfferItem2 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** UnitPrice */
    UnitPrice?: TotalPrice5;
    /** Service */
    Service?: Service8;
    /** Eligibility */
    Eligibility?: Eligibility2;
}
