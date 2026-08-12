import { ContactInfo12 } from "./ContactInfo12";

/**
 * Org
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Org10 {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo12;
}
