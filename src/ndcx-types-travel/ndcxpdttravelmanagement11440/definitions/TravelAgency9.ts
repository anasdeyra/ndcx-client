import { ContactInfo10 } from "./ContactInfo10";
import { TravelAgent9 } from "./TravelAgent9";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface TravelAgency9 {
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
    ContactInfo?: Array<ContactInfo10>;
    /** TravelAgent */
    TravelAgent?: TravelAgent9;
}
