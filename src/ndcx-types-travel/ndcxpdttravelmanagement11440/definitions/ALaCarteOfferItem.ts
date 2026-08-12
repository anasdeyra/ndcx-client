import { TotalPrice } from "./TotalPrice";
import { Service1 } from "./Service1";
import { Eligibility } from "./Eligibility";

/**
 * ALaCarteOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface ALaCarteOfferItem {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** UnitPrice */
    UnitPrice?: TotalPrice;
    /** Service */
    Service?: Service1;
    /** Eligibility */
    Eligibility?: Eligibility;
}
