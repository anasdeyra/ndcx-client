import { Phone7 } from "./Phone7";
import { OtherAddress7 } from "./OtherAddress7";
import { EmailAddress7 } from "./EmailAddress7";
import { Individual7 } from "./Individual7";
import { PostalAddress7 } from "./PostalAddress7";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ContactInfo7 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone7>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress7>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress7>;
    /** Individual */
    Individual?: Individual7;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress7>;
}
