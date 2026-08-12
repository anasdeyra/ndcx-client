import { SurnameSuffix1 } from "./SurnameSuffix1";

/** Name */
export interface Name1 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix1;
    /** xs:string */
    Middle?: Array<string>;
}
