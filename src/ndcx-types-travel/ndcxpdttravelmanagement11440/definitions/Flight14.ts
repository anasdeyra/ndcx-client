import { SegmentReferences5 } from "./SegmentReferences5";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Flight14 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences5>;
}
