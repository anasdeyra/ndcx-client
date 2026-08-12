import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface AircraftMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
