import { CheckedBagMetadatas } from "./CheckedBagMetadatas";
import { CarryOnBagMetadatas } from "./CarryOnBagMetadatas";
import { BaggageDisclosureMetadatas } from "./BaggageDisclosureMetadatas";
import { BaggageDetailMetadata } from "./BaggageDetailMetadata";
import { BaggageQueryMetadata } from "./BaggageQueryMetadata";

/**
 * Baggage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Baggage {
    /** CheckedBagMetadatas */
    CheckedBagMetadatas?: CheckedBagMetadatas;
    /** CarryOnBagMetadatas */
    CarryOnBagMetadatas?: CarryOnBagMetadatas;
    /** BaggageDisclosureMetadatas */
    BaggageDisclosureMetadatas?: BaggageDisclosureMetadatas;
    /** BaggageDetailMetadata */
    BaggageDetailMetadata?: BaggageDetailMetadata;
    /** BaggageQueryMetadata */
    BaggageQueryMetadata?: BaggageQueryMetadata;
}
