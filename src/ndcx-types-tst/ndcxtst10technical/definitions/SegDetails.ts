import { DepartureCity } from "./DepartureCity";
import { AirlineDetail } from "./AirlineDetail";
import { SegmentDetail } from "./SegmentDetail";

/**
 * segDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface SegDetails {
    /** departureCity */
    departureCity?: DepartureCity;
    /** arrivalCity */
    arrivalCity?: DepartureCity;
    /** airlineDetail */
    airlineDetail?: AirlineDetail;
    /** segmentDetail */
    segmentDetail?: SegmentDetail;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    ticketingStatus?: string;
}
