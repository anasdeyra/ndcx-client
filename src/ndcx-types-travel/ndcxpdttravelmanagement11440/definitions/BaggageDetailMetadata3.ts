import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Attributes3 } from "./Attributes3";

/**
 * BaggageDetailMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface BaggageDetailMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** Attributes */
    Attributes?: Attributes3;
    /** xs:string */
    FareTariff?: string;
    /** xs:string */
    FareRule?: string;
    /** xs:string */
    FareCat?: string;
}
