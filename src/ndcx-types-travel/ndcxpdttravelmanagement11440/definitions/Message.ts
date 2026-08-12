import { Media15 } from "./Media15";
import { Associations10 } from "./Associations10";

/** Message */
export interface Message {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    MarkupStyle?: string;
    /** xs:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media15>;
    /** Associations */
    Associations?: Associations10;
}
