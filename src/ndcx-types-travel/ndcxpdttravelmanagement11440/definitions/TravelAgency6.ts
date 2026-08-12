import { ContactInfo7 } from "./ContactInfo7";
import { TravelAgent6 } from "./TravelAgent6";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface TravelAgency6 {
    /** ID_Type|xs:token */
    AgencyID?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ID_Type|xs:token */
    PseudoCityID?: string;
    /** TravelAgencyTypeCodeType|TravelAgencyTypeCodeContentType */
    TypeCode?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo7>;
    /** TravelAgent */
    TravelAgent?: TravelAgent6;
}
