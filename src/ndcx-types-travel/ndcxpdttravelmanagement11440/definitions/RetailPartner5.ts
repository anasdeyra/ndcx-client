import { ContactInfo6 } from "./ContactInfo6";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface RetailPartner5 {
    /** ID_Type|xs:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo6>;
}
