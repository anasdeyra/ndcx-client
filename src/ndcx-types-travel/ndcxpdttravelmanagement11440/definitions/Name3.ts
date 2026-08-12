import { SurnameSuffix3 } from "./SurnameSuffix3";

/** Name */
export interface Name3 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix3;
    /** xs:string */
    Middle?: Array<string>;
}
