import { ContactInfo10 } from "./ContactInfo10";

/**
 * RetailPartner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface RetailPartner8 {
    /** ID_Type|xs:token */
    RetailPartnerID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo10;
}
