
/** NameDetail */
export interface NameDetail4 {
    /** ProperNameSimpleType|xs:string|maxLength */
    GivenNamePrefix?: Array<string>;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TitleSuffix?: Array<string>;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    SurnamePrefix?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    SurnameSuffix?: Array<string>;
}
