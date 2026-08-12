import { Type7 } from "./Type7";

/**
 * Formatting
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Formatting1 {
    /** Type */
    Type?: Type7;
    /** xs:language */
    Language?: string;
    /** StringLength1to16 */
    TimeFormat?: string;
    /** xs:boolean */
    HotelTerms?: boolean;
}
