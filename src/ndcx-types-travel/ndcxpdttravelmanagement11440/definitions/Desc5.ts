import { Media8 } from "./Media8";

/**
 * Desc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Desc5 {
    /** ID_Type|xs:token */
    DescID?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    MarkupStyleText?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Media */
    Media?: Media8;
}
