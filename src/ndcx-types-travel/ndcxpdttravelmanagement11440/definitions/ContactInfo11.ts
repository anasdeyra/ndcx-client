import { Phone11 } from "./Phone11";
import { OtherAddress11 } from "./OtherAddress11";
import { EmailAddress11 } from "./EmailAddress11";
import { Individual11 } from "./Individual11";
import { PostalAddress11 } from "./PostalAddress11";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ContactInfo11 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone11>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress11>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress11>;
    /** Individual */
    Individual?: Individual11;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress11>;
}
