import { CheckedBagMetadatas1 } from "./CheckedBagMetadatas1";
import { CarryOnBagMetadatas1 } from "./CarryOnBagMetadatas1";
import { BaggageDisclosureMetadatas1 } from "./BaggageDisclosureMetadatas1";
import { BaggageDetailMetadata1 } from "./BaggageDetailMetadata1";
import { BaggageQueryMetadata1 } from "./BaggageQueryMetadata1";

/**
 * Baggage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Baggage1 {
    /** CheckedBagMetadatas */
    CheckedBagMetadatas?: CheckedBagMetadatas1;
    /** CarryOnBagMetadatas */
    CarryOnBagMetadatas?: CarryOnBagMetadatas1;
    /** BaggageDisclosureMetadatas */
    BaggageDisclosureMetadatas?: BaggageDisclosureMetadatas1;
    /** BaggageDetailMetadata */
    BaggageDetailMetadata?: BaggageDetailMetadata1;
    /** BaggageQueryMetadata */
    BaggageQueryMetadata?: BaggageQueryMetadata1;
}
