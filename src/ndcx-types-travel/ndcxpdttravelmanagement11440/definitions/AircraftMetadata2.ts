import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface AircraftMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
