import { Media } from "./Media";

/**
 * Desc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Desc {
    /** ID_Type|xsd:token */
    DescID?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    MarkupStyleText?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Media[] */
    Media?: Array<Media>;
}
