import { FlightSegmentReference } from "./FlightSegmentReference";
import { OriginDestinationReferences1 } from "./OriginDestinationReferences1";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Flight3 {
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** FlightSegmentReference */
    FlightSegmentReference?: FlightSegmentReference;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** OriginDestinationReferences[] */
    OriginDestinationReferences?: Array<OriginDestinationReferences1>;
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    FlightReferences?: string;
}
