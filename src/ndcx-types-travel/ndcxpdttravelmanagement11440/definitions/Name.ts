import { SurnameSuffix } from "./SurnameSuffix";

/** Name */
export interface Name {
    /** ProperNameSimpleType|xsd:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Given?: Array<string>;
    /** xsd:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix;
    /** xsd:string */
    Middle?: Array<string>;
}
