import { ContactInfo } from "./ContactInfo";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface RetailPartner {
    /** ID_Type|xsd:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo;
}
