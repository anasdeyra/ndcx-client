import { SelectedALaCarteOfferItem1 } from "./SelectedALaCarteOfferItem1";
import { SelectedBundleServices1 } from "./SelectedBundleServices1";
import { SelectedSeat1 } from "./SelectedSeat1";

/**
 * SelectedOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface SelectedOfferItem1 {
    /** ID_Type|xs:token */
    OfferItemRefID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** SelectedALaCarteOfferItem */
    SelectedALaCarteOfferItem?: SelectedALaCarteOfferItem1;
    /** SelectedBundleServices */
    SelectedBundleServices?: SelectedBundleServices1;
    /** SelectedSeat */
    SelectedSeat?: SelectedSeat1;
}
