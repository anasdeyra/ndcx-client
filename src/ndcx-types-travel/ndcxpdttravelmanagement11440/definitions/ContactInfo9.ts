import { Phone9 } from "./Phone9";
import { OtherAddress9 } from "./OtherAddress9";
import { EmailAddress9 } from "./EmailAddress9";
import { Individual9 } from "./Individual9";
import { PostalAddress9 } from "./PostalAddress9";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface ContactInfo9 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone9>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress9>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress9>;
    /** Individual */
    Individual?: Individual9;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress9>;
}
