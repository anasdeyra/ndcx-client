import { Media13 } from "./Media13";

/**
 * Desc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Desc7 {
    /** ID_Type|xs:token */
    DescID?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    MarkupStyleText?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Media */
    Media?: Media13;
}
