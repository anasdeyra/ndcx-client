import { AddressContact1 } from "./AddressContact1";
import { EmailContact1 } from "./EmailContact1";
import { OtherContactMethod1 } from "./OtherContactMethod1";
import { PhoneContact1 } from "./PhoneContact1";
import { Name1 } from "./Name1";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Contact1 {
    /** AddressContact */
    AddressContact?: AddressContact1;
    /** EmailContact */
    EmailContact?: EmailContact1;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod1;
    /** PhoneContact */
    PhoneContact?: PhoneContact1;
    /** Name */
    Name?: Name1;
}
