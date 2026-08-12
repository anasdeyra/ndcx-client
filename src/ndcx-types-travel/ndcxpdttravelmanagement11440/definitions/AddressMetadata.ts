import { AugmentationPoint } from "./AugmentationPoint";
import { Position1 } from "./Position1";
import { AddressFields } from "./AddressFields";

/**
 * AddressMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AddressMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Position */
    Position?: Position1;
    /** xsd:string */
    AddressType?: string;
    /** AddressFields */
    AddressFields?: AddressFields;
}
