import { Dummy1 } from "./Dummy1";
import { PassengerAssocation } from "./PassengerAssocation";
import { TourTotalPrices } from "./TourTotalPrices";

/** tourDetailedPriceInfo */
export interface TourDetailedPriceInfo {
    /** markerSpecificRead */
    markerSpecificRead?: Dummy1;
    /** productId */
    productId?: PassengerAssocation;
    /** productPrice */
    productPrice?: TourTotalPrices;
}
