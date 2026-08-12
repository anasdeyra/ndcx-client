import { AddressContact5 } from "./AddressContact5";
import { EmailContact5 } from "./EmailContact5";
import { OtherContactMethod5 } from "./OtherContactMethod5";
import { PhoneContact5 } from "./PhoneContact5";
import { Name6 } from "./Name6";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Contact5 {
    /** AddressContact */
    AddressContact?: AddressContact5;
    /** EmailContact */
    EmailContact?: EmailContact5;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod5;
    /** PhoneContact */
    PhoneContact?: PhoneContact5;
    /** Name */
    Name?: Name6;
}
