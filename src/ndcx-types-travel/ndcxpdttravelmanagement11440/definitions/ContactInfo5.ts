import { PostalAddress5 } from "./PostalAddress5";
import { OtherAddress5 } from "./OtherAddress5";
import { Individual5 } from "./Individual5";
import { Phone5 } from "./Phone5";
import { EmailAddress5 } from "./EmailAddress5";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface ContactInfo5 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRefID?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress5>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress5>;
    /** Individual */
    Individual?: Individual5;
    /** Phone[] */
    Phone?: Array<Phone5>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress5>;
}
