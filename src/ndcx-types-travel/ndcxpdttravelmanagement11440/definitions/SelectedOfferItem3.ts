import { SelectedALaCarteOfferItem3 } from "./SelectedALaCarteOfferItem3";
import { SelectedBundleServices3 } from "./SelectedBundleServices3";
import { SelectedSeat3 } from "./SelectedSeat3";

/**
 * SelectedOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface SelectedOfferItem3 {
    /** ID_Type|xs:token */
    OfferItemRefID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** SelectedALaCarteOfferItem */
    SelectedALaCarteOfferItem?: SelectedALaCarteOfferItem3;
    /** SelectedBundleServices */
    SelectedBundleServices?: SelectedBundleServices3;
    /** SelectedSeat */
    SelectedSeat?: SelectedSeat3;
}
