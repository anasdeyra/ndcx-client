import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Position8 } from "./Position8";
import { AddressFields3 } from "./AddressFields3";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface AddressMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** Position */
    Position?: Position8;
    /** xs:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields3;
}
