import { ContactInfo7 } from "./ContactInfo7";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface RetailPartner6 {
    /** ID_Type|xs:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo7;
}
