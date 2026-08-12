import { ContactInformation } from "./ContactInformation";

/**
 * writtenConfirmationContact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface WrittenConfirmationContact {
    /** contactInformation[] */
    contactInformation?: Array<ContactInformation>;
}
