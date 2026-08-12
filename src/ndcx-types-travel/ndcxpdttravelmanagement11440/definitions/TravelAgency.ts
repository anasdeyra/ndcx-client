import { ContactInfo } from "./ContactInfo";
import { TravelAgent } from "./TravelAgent";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface TravelAgency {
    /** ID_Type|xsd:token */
    AgencyID?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ID_Type|xsd:token */
    PseudoCityID?: string;
    /** TravelAgencyTypeCodeType|TravelAgencyTypeCodeContentType */
    TypeCode?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo>;
    /** TravelAgent */
    TravelAgent?: TravelAgent;
}
