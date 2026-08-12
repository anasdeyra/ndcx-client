import { TravelProduct } from "./TravelProduct";
import { MessageAction } from "./MessageAction";
import { RelatedProduct } from "./RelatedProduct";
import { SelectionDetailsAir } from "./SelectionDetailsAir";
import { ReservationInfo1 } from "./ReservationInfo1";
import { FreetextItinerary } from "./FreetextItinerary";

/** airAuxItinerary */
export interface AirAuxItinerary {
    /** travelProduct */
    travelProduct?: TravelProduct;
    /** messageAction */
    messageAction?: MessageAction;
    /** relatedProduct */
    relatedProduct?: RelatedProduct;
    /** selectionDetailsAir */
    selectionDetailsAir?: SelectionDetailsAir;
    /** reservationInfoSell */
    reservationInfoSell?: ReservationInfo1;
    /** freetextItinerary */
    freetextItinerary?: FreetextItinerary;
}
