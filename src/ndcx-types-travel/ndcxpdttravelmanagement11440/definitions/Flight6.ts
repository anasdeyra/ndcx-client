import { OriginDestinationReferences2 } from "./OriginDestinationReferences2";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Flight6 {
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** OriginDestinationReferences[] */
    OriginDestinationReferences?: Array<OriginDestinationReferences2>;
    /** InstanceClassRefSimpleType|xs:token */
    SegmentReferences?: string;
}
