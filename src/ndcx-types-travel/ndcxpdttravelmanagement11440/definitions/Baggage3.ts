import { CheckedBagMetadatas3 } from "./CheckedBagMetadatas3";
import { CarryOnBagMetadatas3 } from "./CarryOnBagMetadatas3";
import { BaggageDisclosureMetadatas3 } from "./BaggageDisclosureMetadatas3";
import { BaggageDetailMetadata3 } from "./BaggageDetailMetadata3";
import { BaggageQueryMetadata3 } from "./BaggageQueryMetadata3";

/**
 * Baggage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Baggage3 {
    /** CheckedBagMetadatas */
    CheckedBagMetadatas?: CheckedBagMetadatas3;
    /** CarryOnBagMetadatas */
    CarryOnBagMetadatas?: CarryOnBagMetadatas3;
    /** BaggageDisclosureMetadatas */
    BaggageDisclosureMetadatas?: BaggageDisclosureMetadatas3;
    /** BaggageDetailMetadata */
    BaggageDetailMetadata?: BaggageDetailMetadata3;
    /** BaggageQueryMetadata */
    BaggageQueryMetadata?: BaggageQueryMetadata3;
}
