
/**
 * PaymentAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaymentAddress {
    /** xsd:string */
    Street?: Array<string>;
    /** xsd:string */
    PO_Box?: string;
    /** xsd:string */
    BuildingRoom?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    City?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    StateProv?: string;
    /** xsd:string */
    PostalCode?: string;
    /** xsd:string */
    Country?: string;
}
