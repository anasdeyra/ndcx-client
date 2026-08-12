import { SelectedALaCarteOfferItem } from "./SelectedALaCarteOfferItem";
import { SelectedBundleServices } from "./SelectedBundleServices";
import { SelectedSeat } from "./SelectedSeat";

/**
 * SelectedOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SelectedOfferItem {
    /** ID_Type|xsd:token */
    OfferItemRefID?: string;
    /** ID_Type|xsd:token */
    PaxRefID?: Array<string>;
    /** SelectedALaCarteOfferItem */
    SelectedALaCarteOfferItem?: SelectedALaCarteOfferItem;
    /** SelectedBundleServices */
    SelectedBundleServices?: SelectedBundleServices;
    /** SelectedSeat */
    SelectedSeat?: SelectedSeat;
}
