import { FlightAssociations } from "./FlightAssociations";

/**
 * SelectedALaCarteOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SelectedALaCarteOfferItem {
    /** QtyType|xs:decimal */
    Qty?: number;
    /** FlightAssociations */
    FlightAssociations?: FlightAssociations;
}
