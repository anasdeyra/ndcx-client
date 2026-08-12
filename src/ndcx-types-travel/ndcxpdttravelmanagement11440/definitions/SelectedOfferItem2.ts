import { SelectedALaCarteOfferItem2 } from "./SelectedALaCarteOfferItem2";
import { SelectedBundleServices2 } from "./SelectedBundleServices2";
import { SelectedSeat2 } from "./SelectedSeat2";

/**
 * SelectedOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface SelectedOfferItem2 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** SelectedALaCarteOfferItem */
    SelectedALaCarteOfferItem?: SelectedALaCarteOfferItem2;
    /** SelectedBundleServices */
    SelectedBundleServices?: SelectedBundleServices2;
    /** SelectedSeat */
    SelectedSeat?: SelectedSeat2;
}
