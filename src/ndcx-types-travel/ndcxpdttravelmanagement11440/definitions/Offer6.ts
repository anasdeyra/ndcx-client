import { DisclosureMetadatas2 } from "./DisclosureMetadatas2";
import { OfferMetadatas2 } from "./OfferMetadatas2";
import { OfferInstructionMetadatas2 } from "./OfferInstructionMetadatas2";
import { OfferPenaltyMetadatas2 } from "./OfferPenaltyMetadatas2";
import { OfferTermsMetadatas2 } from "./OfferTermsMetadatas2";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Offer6 {
    /** DisclosureMetadatas */
    DisclosureMetadatas?: DisclosureMetadatas2;
    /** OfferMetadatas */
    OfferMetadatas?: OfferMetadatas2;
    /** OfferInstructionMetadatas */
    OfferInstructionMetadatas?: OfferInstructionMetadatas2;
    /** OfferPenaltyMetadatas */
    OfferPenaltyMetadatas?: OfferPenaltyMetadatas2;
    /** OfferTermsMetadatas */
    OfferTermsMetadatas?: OfferTermsMetadatas2;
}
