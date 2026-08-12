import { ContactInfo10 } from "./ContactInfo10";

/**
 * Org
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Org9 {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo10;
}
