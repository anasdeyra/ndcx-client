import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Position3 } from "./Position3";
import { AddressFields1 } from "./AddressFields1";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AddressMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** Position */
    Position?: Position3;
    /** xs:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields1;
}
