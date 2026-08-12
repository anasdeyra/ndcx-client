import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface AircraftMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
