import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface AircraftMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
