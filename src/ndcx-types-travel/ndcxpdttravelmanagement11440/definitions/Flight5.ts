import { FlightSegmentReference1 } from "./FlightSegmentReference1";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Flight5 {
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** FlightSegmentReference */
    FlightSegmentReference?: FlightSegmentReference1;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    FlightReferences?: string;
}
