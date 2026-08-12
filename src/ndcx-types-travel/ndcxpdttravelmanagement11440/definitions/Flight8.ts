import { SegmentReferences2 } from "./SegmentReferences2";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Flight8 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences2>;
}
