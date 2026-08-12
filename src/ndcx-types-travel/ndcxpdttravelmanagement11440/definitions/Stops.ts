import { StopLocations } from "./StopLocations";

/**
 * Stops
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Stops {
    /** xsd:integer */
    StopQuantity?: number;
    /** StopLocations */
    StopLocations?: StopLocations;
}
