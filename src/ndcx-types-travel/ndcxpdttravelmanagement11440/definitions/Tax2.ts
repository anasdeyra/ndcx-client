
/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Tax2 {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Designator?: string;
    /** xsd:decimal */
    Amount?: number;
    /** CountrySimpleType|xsd:string|pattern */
    CountryCode?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Nature?: string;
    /** xsd:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Description?: string;
}
