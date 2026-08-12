import { TotalPrice6 } from "./TotalPrice6";
import { Service10 } from "./Service10";
import { Eligibility3 } from "./Eligibility3";

/**
 * ALaCarteOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ALaCarteOfferItem3 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** UnitPrice */
    UnitPrice?: TotalPrice6;
    /** Service */
    Service?: Service10;
    /** Eligibility */
    Eligibility?: Eligibility3;
}
