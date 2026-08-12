import { Position } from "./Position";

/**
 * Links
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Links {
    /** xsd:anyURI */
    MediaLink?: string;
    /** Position */
    Position?: Position;
}
