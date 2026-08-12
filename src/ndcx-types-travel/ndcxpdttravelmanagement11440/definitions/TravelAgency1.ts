import { ContactInfo2 } from "./ContactInfo2";
import { TravelAgent1 } from "./TravelAgent1";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface TravelAgency1 {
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
    ContactInfo?: Array<ContactInfo2>;
    /** TravelAgent */
    TravelAgent?: TravelAgent1;
}
