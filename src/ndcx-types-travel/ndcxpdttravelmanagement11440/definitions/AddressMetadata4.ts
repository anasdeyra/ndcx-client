import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Position10 } from "./Position10";
import { AddressFields4 } from "./AddressFields4";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface AddressMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** Position */
    Position?: Position10;
    /** xs:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields4;
}
