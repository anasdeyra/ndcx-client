
/**
 * CardHolderBillingAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CardHolderBillingAddress {
    /** xs:string|AddressAtOrigin,AddressAtDestination */
    Application?: string;
    /** xs:string */
    Street?: Array<string>;
    /** xs:string */
    BuildingRoom?: string;
    /** xs:string */
    PO_Box?: string;
    /** xs:string */
    CityName?: string;
    /** xs:string */
    StateProv?: string;
    /** xs:string|maxLength */
    PostalCode?: string;
    /** CountrySimpleType|xs:string|pattern */
    CountryCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    County?: string;
}
