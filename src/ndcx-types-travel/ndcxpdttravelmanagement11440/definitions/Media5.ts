import { MediaItems } from "./MediaItems";

/**
 * Media
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Media5 {
    /** xs:token */
    MediaGroupreference?: string;
    /** MediaItems[] */
    MediaItems?: Array<MediaItems>;
}
