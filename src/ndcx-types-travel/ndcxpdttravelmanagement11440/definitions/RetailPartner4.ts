import { ContactInfo5 } from "./ContactInfo5";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface RetailPartner4 {
    /** ID_Type|xs:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo5>;
}
