import { MediaItems1 } from "./MediaItems1";

/**
 * Media
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Media11 {
    /** xs:token */
    MediaGroupreference?: string;
    /** MediaItems[] */
    MediaItems?: Array<MediaItems1>;
}
