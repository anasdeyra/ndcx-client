import { AddressContact4 } from "./AddressContact4";
import { EmailContact4 } from "./EmailContact4";
import { OtherContactMethod4 } from "./OtherContactMethod4";
import { PhoneContact4 } from "./PhoneContact4";
import { Name5 } from "./Name5";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Contact4 {
    /** AddressContact */
    AddressContact?: AddressContact4;
    /** EmailContact */
    EmailContact?: EmailContact4;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod4;
    /** PhoneContact */
    PhoneContact?: PhoneContact4;
    /** Name */
    Name?: Name5;
}
