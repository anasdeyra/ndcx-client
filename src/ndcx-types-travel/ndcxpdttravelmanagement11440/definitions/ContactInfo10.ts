import { Phone10 } from "./Phone10";
import { OtherAddress10 } from "./OtherAddress10";
import { EmailAddress10 } from "./EmailAddress10";
import { Individual10 } from "./Individual10";
import { PostalAddress10 } from "./PostalAddress10";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ContactInfo10 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone10>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress10>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress10>;
    /** Individual */
    Individual?: Individual10;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress10>;
}
