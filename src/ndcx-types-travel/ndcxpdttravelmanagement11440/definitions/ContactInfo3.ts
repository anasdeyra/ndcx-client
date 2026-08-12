import { Individual3 } from "./Individual3";
import { Phone3 } from "./Phone3";
import { OtherAddress3 } from "./OtherAddress3";
import { PostalAddress3 } from "./PostalAddress3";
import { EmailAddress3 } from "./EmailAddress3";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface ContactInfo3 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRefID?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Individual */
    Individual?: Individual3;
    /** Phone[] */
    Phone?: Array<Phone3>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress3>;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress3>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress3>;
}
