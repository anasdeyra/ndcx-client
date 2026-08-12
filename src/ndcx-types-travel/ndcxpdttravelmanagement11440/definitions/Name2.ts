import { SurnameSuffix2 } from "./SurnameSuffix2";

/** Name */
export interface Name2 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix2;
    /** xs:string */
    Middle?: Array<string>;
}
