
/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Tax12 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Designator?: string;
    /** xs:decimal */
    Amount?: number;
    /** CountrySimpleType|xs:string|pattern */
    CountryCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Nature?: string;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
}
