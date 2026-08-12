import { Order8 } from "./Order8";
import { Offer7 } from "./Offer7";
import { OriginDest5 } from "./OriginDest5";

/**
 * CoreRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CoreRequest1 {
    /** Order */
    Order?: Order8;
    /** Offer[] */
    Offer?: Array<Offer7>;
    /** OriginDest[] */
    OriginDest?: Array<OriginDest5>;
}
