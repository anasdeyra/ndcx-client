import { AugmentationPoint } from "./AugmentationPoint";
import { NameDetail } from "./NameDetail";

/**
 * PassengerMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PassengerMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** NameDetail */
    NameDetail?: NameDetail;
}
