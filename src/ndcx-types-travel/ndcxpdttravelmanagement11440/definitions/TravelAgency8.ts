import { ContactInfo9 } from "./ContactInfo9";
import { TravelAgent8 } from "./TravelAgent8";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface TravelAgency8 {
    /** ID_Type|xs:token */
    AgencyID?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ID_Type|xs:token */
    PseudoCityID?: string;
    /** AgencyTypeCodeType|AgencyTypeCodeContentType */
    TypeCode?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo9>;
    /** TravelAgent */
    TravelAgent?: TravelAgent8;
}
