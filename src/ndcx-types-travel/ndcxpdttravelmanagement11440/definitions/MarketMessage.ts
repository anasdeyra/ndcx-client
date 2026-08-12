import { Media4 } from "./Media4";
import { Associations2 } from "./Associations2";

/** MarketMessage */
export interface MarketMessage {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    MarkupStyle?: string;
    /** xs:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media4>;
    /** Associations */
    Associations?: Associations2;
}
