import { AddressContact3 } from "./AddressContact3";
import { EmailContact3 } from "./EmailContact3";
import { OtherContactMethod3 } from "./OtherContactMethod3";
import { PhoneContact3 } from "./PhoneContact3";
import { Name4 } from "./Name4";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Contact3 {
    /** AddressContact */
    AddressContact?: AddressContact3;
    /** EmailContact */
    EmailContact?: EmailContact3;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod3;
    /** PhoneContact */
    PhoneContact?: PhoneContact3;
    /** Name */
    Name?: Name4;
}
