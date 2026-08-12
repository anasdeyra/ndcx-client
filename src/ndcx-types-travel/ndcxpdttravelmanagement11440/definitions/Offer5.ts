import { DisclosureMetadatas1 } from "./DisclosureMetadatas1";
import { OfferMetadatas1 } from "./OfferMetadatas1";
import { OfferInstructionMetadatas1 } from "./OfferInstructionMetadatas1";
import { OfferPenaltyMetadatas1 } from "./OfferPenaltyMetadatas1";
import { OfferTermsMetadatas1 } from "./OfferTermsMetadatas1";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Offer5 {
    /** DisclosureMetadatas */
    DisclosureMetadatas?: DisclosureMetadatas1;
    /** OfferMetadatas */
    OfferMetadatas?: OfferMetadatas1;
    /** OfferInstructionMetadatas */
    OfferInstructionMetadatas?: OfferInstructionMetadatas1;
    /** OfferPenaltyMetadatas */
    OfferPenaltyMetadatas?: OfferPenaltyMetadatas1;
    /** OfferTermsMetadatas */
    OfferTermsMetadatas?: OfferTermsMetadatas1;
}
