
/** Fee */
export interface Fee1 {
    /** xsd:decimal */
    Amount?: number;
    /** xsd:decimal */
    LocalAmount?: number;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Designator?: string;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Description?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Nature?: string;
}
