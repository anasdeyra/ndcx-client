import { TravelAgent7 } from "./TravelAgent7";

/**
 * TravelAgency
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TravelAgency7 {
    /** ID_Type|xs:token */
    AgencyID?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ID_Type|xs:token */
    PseudoCityID?: string;
    /** AgencyTypeCodeType|AgencyTypeContentType */
    TypeCode?: string;
    /** TravelAgent */
    TravelAgent?: TravelAgent7;
}
