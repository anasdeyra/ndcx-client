import { ContactInfo7 } from "./ContactInfo7";

/**
 * Org
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Org6 {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo7;
}
