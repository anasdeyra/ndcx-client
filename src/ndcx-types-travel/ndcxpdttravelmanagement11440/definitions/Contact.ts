import { AddressContact } from "./AddressContact";
import { EmailContact } from "./EmailContact";
import { OtherContactMethod } from "./OtherContactMethod";
import { PhoneContact } from "./PhoneContact";
import { Name } from "./Name";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Contact {
    /** AddressContact */
    AddressContact?: AddressContact;
    /** EmailContact */
    EmailContact?: EmailContact;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod;
    /** PhoneContact */
    PhoneContact?: PhoneContact;
    /** Name */
    Name?: Name;
}
