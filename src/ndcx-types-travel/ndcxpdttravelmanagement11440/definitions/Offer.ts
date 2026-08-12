import { DisclosureMetadatas } from "./DisclosureMetadatas";
import { OfferMetadatas } from "./OfferMetadatas";
import { OfferInstructionMetadatas } from "./OfferInstructionMetadatas";
import { OfferPenaltyMetadatas } from "./OfferPenaltyMetadatas";
import { OfferTermsMetadatas } from "./OfferTermsMetadatas";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Offer {
    /** DisclosureMetadatas */
    DisclosureMetadatas?: DisclosureMetadatas;
    /** OfferMetadatas */
    OfferMetadatas?: OfferMetadatas;
    /** OfferInstructionMetadatas */
    OfferInstructionMetadatas?: OfferInstructionMetadatas;
    /** OfferPenaltyMetadatas */
    OfferPenaltyMetadatas?: OfferPenaltyMetadatas;
    /** OfferTermsMetadatas */
    OfferTermsMetadatas?: OfferTermsMetadatas;
}
