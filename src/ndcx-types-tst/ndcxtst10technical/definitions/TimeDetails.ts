import { FirstDateTimeDetail } from "./FirstDateTimeDetail";
import { RangeOfDate } from "./RangeOfDate";
import { TripDetails } from "./TripDetails";

/**
 * timeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TimeDetails {
    /** firstDateTimeDetail */
    firstDateTimeDetail?: FirstDateTimeDetail;
    /** rangeOfDate */
    rangeOfDate?: RangeOfDate;
    /** tripDetails */
    tripDetails?: TripDetails;
}
