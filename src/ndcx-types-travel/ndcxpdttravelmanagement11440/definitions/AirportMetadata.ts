import { AugmentationPoint } from "./AugmentationPoint";
import { Contacts } from "./Contacts";
import { Directions2 } from "./Directions2";
import { Position1 } from "./Position1";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AirportMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Contacts */
    Contacts?: Contacts;
    /** Directions */
    Directions?: Directions2;
    /** Position */
    Position?: Position1;
}
