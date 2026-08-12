
/**
 * Direction
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Direction10 {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** xs:anyURI */
    Link?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    From?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    To?: string;
}
