import { DisclosureMetadatas3 } from "./DisclosureMetadatas3";
import { OfferMetadatas3 } from "./OfferMetadatas3";
import { OfferInstructionMetadatas3 } from "./OfferInstructionMetadatas3";
import { OfferPenaltyMetadatas3 } from "./OfferPenaltyMetadatas3";
import { OfferTermsMetadatas3 } from "./OfferTermsMetadatas3";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Offer8 {
    /** DisclosureMetadatas */
    DisclosureMetadatas?: DisclosureMetadatas3;
    /** OfferMetadatas */
    OfferMetadatas?: OfferMetadatas3;
    /** OfferInstructionMetadatas */
    OfferInstructionMetadatas?: OfferInstructionMetadatas3;
    /** OfferPenaltyMetadatas */
    OfferPenaltyMetadatas?: OfferPenaltyMetadatas3;
    /** OfferTermsMetadatas */
    OfferTermsMetadatas?: OfferTermsMetadatas3;
}
