import { PostalAddress } from "./PostalAddress";
import { OtherAddress } from "./OtherAddress";
import { Individual } from "./Individual";
import { Phone } from "./Phone";
import { EmailAddress } from "./EmailAddress";

/**
 * ContactInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ContactInfo {
    /** ID_Type|xsd:token */
    ContactInfoID?: string;
    /** TextType|xs:string */
    ContactTypeText?: string;
    /** ID_Type|xsd:token */
    IndividualRefID?: string;
    /** IndType|xs:boolean */
    ContactRefusedInd?: boolean;
    /** PostalAddress[] */
    PostalAddress?: Array<PostalAddress>;
    /** OtherAddress[] */
    OtherAddress?: Array<OtherAddress>;
    /** Individual */
    Individual?: Individual;
    /** Phone[] */
    Phone?: Array<Phone>;
    /** EmailAddress[] */
    EmailAddress?: Array<EmailAddress>;
}
