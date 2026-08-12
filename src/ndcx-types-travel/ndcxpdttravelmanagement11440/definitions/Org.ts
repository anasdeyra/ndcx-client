import { ContactInfo } from "./ContactInfo";

/**
 * Org
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Org {
    /** ID_Type|xsd:token */
    OrgID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo;
}
