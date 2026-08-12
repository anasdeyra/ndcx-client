
/** NameDetail */
export interface NameDetail {
    /** ProperNameSimpleType|xsd:string|maxLength */
    GivenNamePrefix?: Array<string>;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    TitleSuffix?: Array<string>;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    SurnamePrefix?: string;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    SurnameSuffix?: Array<string>;
}
