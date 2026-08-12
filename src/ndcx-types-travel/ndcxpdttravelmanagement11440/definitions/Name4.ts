import { SurnameSuffix4 } from "./SurnameSuffix4";

/** Name */
export interface Name4 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix4;
    /** xs:string */
    Middle?: Array<string>;
}
