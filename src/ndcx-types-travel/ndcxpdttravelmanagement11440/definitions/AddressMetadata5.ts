import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Position12 } from "./Position12";
import { AddressFields5 } from "./AddressFields5";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface AddressMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** Position */
    Position?: Position12;
    /** xs:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields5;
}
