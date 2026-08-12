import { Media10 } from "./Media10";
import { Associations4 } from "./Associations4";

/** MarketMessage */
export interface MarketMessage1 {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    MarkupStyle?: string;
    /** xs:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media10>;
    /** Associations */
    Associations?: Associations4;
}
