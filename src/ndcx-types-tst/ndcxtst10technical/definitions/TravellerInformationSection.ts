import { TravellerInformation3 } from "./TravellerInformation3";
import { RelatedProduct2 } from "./RelatedProduct2";
import { TravelProduct2 } from "./TravelProduct2";
import { ReservationInfo4 } from "./ReservationInfo4";
import { ProductInfo } from "./ProductInfo";
import { MessageAction1 } from "./MessageAction1";

/** travellerInformationSection */
export interface TravellerInformationSection {
    /** travellerInformation */
    travellerInformation?: TravellerInformation3;
    /** relatedProduct */
    relatedProduct?: RelatedProduct2;
    /** travelProduct */
    travelProduct?: TravelProduct2;
    /** reservationInfo */
    reservationInfo?: ReservationInfo4;
    /** productInfo */
    productInfo?: ProductInfo;
    /** messageAction */
    messageAction?: MessageAction1;
}
