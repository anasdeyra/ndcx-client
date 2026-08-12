import { Media7 } from "./Media7";

/**
 * Desc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Desc4 {
    /** ID_Type|xs:token */
    DescID?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    MarkupStyleText?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Media[] */
    Media?: Array<Media7>;
}
