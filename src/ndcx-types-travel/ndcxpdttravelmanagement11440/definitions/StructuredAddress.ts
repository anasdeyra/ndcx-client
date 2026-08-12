
/**
 * StructuredAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface StructuredAddress {
    /** xsd:string|AddressAtOrigin,AddressAtDestination */
    Application?: string;
    /** xsd:string */
    Street?: Array<string>;
    /** xsd:string */
    BuildingRoom?: string;
    /** xsd:string */
    PO_Box?: string;
    /** xsd:string */
    CityName?: string;
    /** xsd:string */
    StateProv?: string;
    /** xsd:string|maxLength */
    PostalCode?: string;
    /** CountrySimpleType|xsd:string|pattern */
    CountryCode?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    County?: string;
}
