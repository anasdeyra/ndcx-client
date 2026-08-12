
/**
 * Direction
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Direction {
    /** DescriptionSimpleType|xsd:string|minLength */
    Text?: string;
    /** xsd:anyURI */
    Link?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    From?: string;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    To?: string;
}
