import { CheckedBagMetadatas2 } from "./CheckedBagMetadatas2";
import { CarryOnBagMetadatas2 } from "./CarryOnBagMetadatas2";
import { BaggageDisclosureMetadatas2 } from "./BaggageDisclosureMetadatas2";
import { BaggageDetailMetadata2 } from "./BaggageDetailMetadata2";
import { BaggageQueryMetadata2 } from "./BaggageQueryMetadata2";

/**
 * Baggage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Baggage2 {
    /** CheckedBagMetadatas */
    CheckedBagMetadatas?: CheckedBagMetadatas2;
    /** CarryOnBagMetadatas */
    CarryOnBagMetadatas?: CarryOnBagMetadatas2;
    /** BaggageDisclosureMetadatas */
    BaggageDisclosureMetadatas?: BaggageDisclosureMetadatas2;
    /** BaggageDetailMetadata */
    BaggageDetailMetadata?: BaggageDetailMetadata2;
    /** BaggageQueryMetadata */
    BaggageQueryMetadata?: BaggageQueryMetadata2;
}
