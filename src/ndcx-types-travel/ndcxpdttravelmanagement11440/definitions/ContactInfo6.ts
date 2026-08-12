import { PostalAddress6 } from "./PostalAddress6";
import { OtherAddress6 } from "./OtherAddress6";
import { Individual6 } from "./Individual6";
import { Phone6 } from "./Phone6";
import { EmailAddress6 } from "./EmailAddress6";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface ContactInfo6 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRefID?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress6>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress6>;
    /** Individual */
    Individual?: Individual6;
    /** Phone[] */
    Phone?: Array<Phone6>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress6>;
}
