import { CabinTypeFilterCriteria } from "./CabinTypeFilterCriteria";
import { OriginDestFilterCriteria } from "./OriginDestFilterCriteria";
import { SegmentFilterCriteria } from "./SegmentFilterCriteria";

/**
 * FlightFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface FlightFilterCriteria {
    /** CodeType|xs:token */
    FareBasisCode?: string;
    /** CabinTypeFilterCriteria */
    CabinTypeFilterCriteria?: CabinTypeFilterCriteria;
    /** OriginDestFilterCriteria */
    OriginDestFilterCriteria?: OriginDestFilterCriteria;
    /** SegmentFilterCriteria[] */
    SegmentFilterCriteria?: Array<SegmentFilterCriteria>;
}
