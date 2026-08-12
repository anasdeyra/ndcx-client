
/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Flight4 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xs:token */
    OriginDestinationReferences?: string;
    /** InstanceClassRefSimpleType|xs:token */
    SegmentReferences?: string;
}
