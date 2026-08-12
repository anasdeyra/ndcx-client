
/** Fee */
export interface Fee16 {
    /** xs:decimal */
    Amount?: number;
    /** xs:decimal */
    LocalAmount?: number;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Designator?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Nature?: string;
}
