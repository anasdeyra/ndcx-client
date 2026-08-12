import { CheckedBagMetadatas4 } from "./CheckedBagMetadatas4";
import { CarryOnBagMetadatas4 } from "./CarryOnBagMetadatas4";
import { BaggageDisclosureMetadatas4 } from "./BaggageDisclosureMetadatas4";
import { BaggageDetailMetadata4 } from "./BaggageDetailMetadata4";
import { BaggageQueryMetadata4 } from "./BaggageQueryMetadata4";

/**
 * Baggage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Baggage4 {
    /** CheckedBagMetadatas */
    CheckedBagMetadatas?: CheckedBagMetadatas4;
    /** CarryOnBagMetadatas */
    CarryOnBagMetadatas?: CarryOnBagMetadatas4;
    /** BaggageDisclosureMetadatas */
    BaggageDisclosureMetadatas?: BaggageDisclosureMetadatas4;
    /** BaggageDetailMetadata */
    BaggageDetailMetadata?: BaggageDetailMetadata4;
    /** BaggageQueryMetadata */
    BaggageQueryMetadata?: BaggageQueryMetadata4;
}
