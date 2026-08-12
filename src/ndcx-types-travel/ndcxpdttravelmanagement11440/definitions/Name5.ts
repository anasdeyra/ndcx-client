import { SurnameSuffix5 } from "./SurnameSuffix5";

/** Name */
export interface Name5 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix5;
    /** xs:string */
    Middle?: Array<string>;
}
