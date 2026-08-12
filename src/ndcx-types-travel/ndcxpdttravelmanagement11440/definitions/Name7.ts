import { SurnameSuffix7 } from "./SurnameSuffix7";

/** Name */
export interface Name7 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix7;
    /** xs:string */
    Middle?: Array<string>;
}
