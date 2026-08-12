import { Phone4 } from "./Phone4";
import { OtherAddress4 } from "./OtherAddress4";
import { EmailAddress4 } from "./EmailAddress4";
import { Individual4 } from "./Individual4";
import { PostalAddress4 } from "./PostalAddress4";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface ContactInfo4 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone4>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress4>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress4>;
    /** Individual */
    Individual?: Individual4;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress4>;
}
