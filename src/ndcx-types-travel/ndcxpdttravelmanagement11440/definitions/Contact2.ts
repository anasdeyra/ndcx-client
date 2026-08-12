import { AddressContact2 } from "./AddressContact2";
import { EmailContact2 } from "./EmailContact2";
import { OtherContactMethod2 } from "./OtherContactMethod2";
import { PhoneContact2 } from "./PhoneContact2";
import { Name3 } from "./Name3";

/**
 * Contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Contact2 {
    /** AddressContact */
    AddressContact?: AddressContact2;
    /** EmailContact */
    EmailContact?: EmailContact2;
    /** OtherContactMethod */
    OtherContactMethod?: OtherContactMethod2;
    /** PhoneContact */
    PhoneContact?: PhoneContact2;
    /** Name */
    Name?: Name3;
}
