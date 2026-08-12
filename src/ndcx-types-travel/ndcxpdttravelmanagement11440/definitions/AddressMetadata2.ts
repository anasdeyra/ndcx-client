import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Position6 } from "./Position6";
import { AddressFields2 } from "./AddressFields2";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface AddressMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** Position */
    Position?: Position6;
    /** xs:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields2;
}
