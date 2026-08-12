import { AugmentationPoint3 } from "./AugmentationPoint3";
import { NameDetail1 } from "./NameDetail1";

/**
 * PassengerMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PassengerMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** NameDetail */
    NameDetail?: NameDetail1;
}
