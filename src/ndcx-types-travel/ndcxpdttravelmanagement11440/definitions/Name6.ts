import { SurnameSuffix6 } from "./SurnameSuffix6";

/** Name */
export interface Name6 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Surname?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Given?: Array<string>;
    /** xs:string */
    Title?: string;
    /** SurnameSuffix */
    SurnameSuffix?: SurnameSuffix6;
    /** xs:string */
    Middle?: Array<string>;
}
