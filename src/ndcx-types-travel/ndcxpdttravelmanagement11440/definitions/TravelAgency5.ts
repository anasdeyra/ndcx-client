import { ContactInfo6 } from "./ContactInfo6";
import { TravelAgent5 } from "./TravelAgent5";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface TravelAgency5 {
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
    ContactInfo?: Array<ContactInfo6>;
    /** TravelAgent */
    TravelAgent?: TravelAgent5;
}
