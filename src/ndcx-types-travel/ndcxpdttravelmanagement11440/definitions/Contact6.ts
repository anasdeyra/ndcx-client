import { AddressContact6 } from "./AddressContact6";
import { EmailContact6 } from "./EmailContact6";
import { OtherContactMethod6 } from "./OtherContactMethod6";
import { PhoneContact6 } from "./PhoneContact6";
import { Name7 } from "./Name7";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Contact6 {
    /** AddressContact */
    AddressContact?: AddressContact6;
    /** EmailContact */
    EmailContact?: EmailContact6;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod6;
    /** PhoneContact */
    PhoneContact?: PhoneContact6;
    /** Name */
    Name?: Name7;
}
