import { Phone1 } from "./Phone1";
import { OtherAddress1 } from "./OtherAddress1";
import { EmailAddress1 } from "./EmailAddress1";
import { Individual1 } from "./Individual1";
import { PostalAddress1 } from "./PostalAddress1";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface ContactInfo1 {
    /** ID_Type|xs:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xs:token */
    IndividualRef?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** Phone[] */
    Phone?: Array<Phone1>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress1>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress1>;
    /** Individual */
    Individual?: Individual1;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress1>;
}
