import { SegmentReferences3 } from "./SegmentReferences3";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Flight10 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences3>;
}
