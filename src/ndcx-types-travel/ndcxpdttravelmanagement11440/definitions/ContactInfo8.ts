import { Phone8 } from "./Phone8";
import { OtherAddress8 } from "./OtherAddress8";
import { EmailAddress8 } from "./EmailAddress8";
import { Individual8 } from "./Individual8";
import { PostalAddress8 } from "./PostalAddress8";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ContactInfo8 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone8>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress8>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress8>;
    /** Individual */
    Individual?: Individual8;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress8>;
}
