import { CalendarDateRequest } from "./CalendarDateRequest";
import { DestArrivalRequest } from "./DestArrivalRequest";
import { JourneyDurationCriteria } from "./JourneyDurationCriteria";
import { OriginDepRequest } from "./OriginDepRequest";

/**
 * OriginDestRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface OriginDestRequest {
    /** ID_Type|xs:token */
    OriginDestID?: string;
    /** ID_Type|xs:token */
    ConnectionCriteriaRefID?: string;
    /** CalendarDateRequest */
    CalendarDateRequest?: CalendarDateRequest;
    /** DestArrivalRequest */
    DestArrivalRequest?: DestArrivalRequest;
    /** JourneyDurationCriteria */
    JourneyDurationCriteria?: JourneyDurationCriteria;
    /** OriginDepRequest */
    OriginDepRequest?: OriginDepRequest;
}
