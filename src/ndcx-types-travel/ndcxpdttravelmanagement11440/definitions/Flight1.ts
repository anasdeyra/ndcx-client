import { SegmentReferences } from "./SegmentReferences";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Flight1 {
    /** xsd:boolean */
    AllFlightInd?: boolean;
    /** xsd:boolean */
    AllOriginDestinationInd?: boolean;
    /** xsd:boolean */
    AllSegmentInd?: boolean;
    /** InstanceClassRefSimpleType|xsd:token */
    OriginDestinationReferences?: string;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences>;
}
