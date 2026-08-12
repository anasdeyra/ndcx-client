import { Phone12 } from "./Phone12";
import { OtherAddress12 } from "./OtherAddress12";
import { EmailAddress12 } from "./EmailAddress12";
import { Individual12 } from "./Individual12";
import { PostalAddress12 } from "./PostalAddress12";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ContactInfo12 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone12>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress12>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress12>;
    /** Individual */
    Individual?: Individual12;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress12>;
}
