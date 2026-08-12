import { TotalPrice4 } from "./TotalPrice4";
import { Service6 } from "./Service6";
import { Eligibility1 } from "./Eligibility1";

/**
 * ALaCarteOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ALaCarteOfferItem1 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** UnitPrice */
    UnitPrice?: TotalPrice4;
    /** Service */
    Service?: Service6;
    /** Eligibility */
    Eligibility?: Eligibility1;
}
