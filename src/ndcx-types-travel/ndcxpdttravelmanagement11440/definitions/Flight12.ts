import { SegmentReferences4 } from "./SegmentReferences4";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Flight12 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences4>;
}
