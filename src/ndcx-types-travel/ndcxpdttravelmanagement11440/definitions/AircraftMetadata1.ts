import { AugmentationPoint3 } from "./AugmentationPoint3";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AircraftMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
