import { ProductDetails3 } from "./ProductDetails3";
import { DepartureInformation } from "./DepartureInformation";
import { ArrivalStationInfo } from "./ArrivalStationInfo";
import { MileageTimeDetails1 } from "./MileageTimeDetails1";
import { TimeDetail } from "./TimeDetail";
import { Facilities } from "./Facilities";

/**
 * flightDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FlightDetail1 {
    /** productDetails */
    productDetails?: ProductDetails3;
    /** departureInformation */
    departureInformation?: DepartureInformation;
    /** arrivalStationInfo */
    arrivalStationInfo?: ArrivalStationInfo;
    /** mileageTimeDetails */
    mileageTimeDetails?: MileageTimeDetails1;
    /** timeDetail */
    timeDetail?: TimeDetail;
    /** facilities[] */
    facilities?: Array<Facilities>;
}
