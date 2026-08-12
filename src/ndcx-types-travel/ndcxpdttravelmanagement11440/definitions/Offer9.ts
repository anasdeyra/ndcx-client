import { DisclosureMetadatas4 } from "./DisclosureMetadatas4";
import { OfferMetadatas4 } from "./OfferMetadatas4";
import { OfferInstructionMetadatas4 } from "./OfferInstructionMetadatas4";
import { OfferPenaltyMetadatas4 } from "./OfferPenaltyMetadatas4";
import { OfferTermsMetadatas4 } from "./OfferTermsMetadatas4";

/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Offer9 {
    /** DisclosureMetadatas */
    DisclosureMetadatas?: DisclosureMetadatas4;
    /** OfferMetadatas */
    OfferMetadatas?: OfferMetadatas4;
    /** OfferInstructionMetadatas */
    OfferInstructionMetadatas?: OfferInstructionMetadatas4;
    /** OfferPenaltyMetadatas */
    OfferPenaltyMetadatas?: OfferPenaltyMetadatas4;
    /** OfferTermsMetadatas */
    OfferTermsMetadatas?: OfferTermsMetadatas4;
}
