import { Media20 } from "./Media20";
import { Associations17 } from "./Associations17";

/** Message */
export interface Message1 {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    MarkupStyle?: string;
    /** xs:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media20>;
    /** Associations */
    Associations?: Associations17;
}
