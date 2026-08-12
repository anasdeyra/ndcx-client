import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Attributes4 } from "./Attributes4";

/**
 * BaggageDetailMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface BaggageDetailMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** Attributes */
    Attributes?: Attributes4;
    /** xs:string */
    FareTariff?: string;
    /** xs:string */
    FareRule?: string;
    /** xs:string */
    FareCat?: string;
}
