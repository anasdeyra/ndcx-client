import { Phone13 } from "./Phone13";
import { OtherAddress13 } from "./OtherAddress13";
import { EmailAddress13 } from "./EmailAddress13";
import { Individual13 } from "./Individual13";
import { PostalAddress13 } from "./PostalAddress13";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ContactInfo13 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone13>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress13>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress13>;
    /** Individual */
    Individual?: Individual13;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress13>;
}
