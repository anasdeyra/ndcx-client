import { Phone2 } from "./Phone2";
import { EmailAddress2 } from "./EmailAddress2";
import { Individual2 } from "./Individual2";
import { PostalAddress2 } from "./PostalAddress2";
import { OtherAddress2 } from "./OtherAddress2";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface ContactInfo2 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRefID?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone2>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress2>;
    /** Individual */
    Individual?: Individual2;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress2>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress2>;
}
