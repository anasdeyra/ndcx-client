import { ContactInfo12 } from "./ContactInfo12";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface RetailPartner9 {
    /** ID_Type|xs:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo12;
}
