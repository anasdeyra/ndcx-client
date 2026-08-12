import { Type6 } from "./Type6";

/**
 * Formatting
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Formatting {
    /** Type */
    Type?: Type6;
    /** xs:language */
    Language?: string;
    /** StringLength1to16 */
    TimeFormat?: string;
    /** xs:boolean */
    HotelTerms?: boolean;
}
