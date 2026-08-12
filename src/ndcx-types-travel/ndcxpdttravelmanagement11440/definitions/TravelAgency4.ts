import { ContactInfo5 } from "./ContactInfo5";
import { TravelAgent4 } from "./TravelAgent4";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface TravelAgency4 {
    /** ID_Type|xs:token */
    AgencyID?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** ID_Type|xs:token */
    PseudoCityID?: string;
    /** AgencyTypeCodeType|AgencyTypeContentType */
    TypeCode?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo5>;
    /** TravelAgent */
    TravelAgent?: TravelAgent4;
}
