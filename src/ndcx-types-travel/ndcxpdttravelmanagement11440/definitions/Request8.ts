import { CoreRequest1 } from "./CoreRequest1";
import { OriginDest6 } from "./OriginDest6";
import { Metadata10 } from "./Metadata10";
import { Paxs2 } from "./Paxs2";
import { Policy3 } from "./Policy3";
import { ResponseParameters5 } from "./ResponseParameters5";
import { ShoppingCriteria3 } from "./ShoppingCriteria3";
import { ShoppingResponse5 } from "./ShoppingResponse5";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Request8 {
    /** CoreRequest */
    CoreRequest?: CoreRequest1;
    /** OriginDest */
    OriginDest?: OriginDest6;
    /** Metadata */
    Metadata?: Metadata10;
    /** Paxs */
    Paxs?: Paxs2;
    /** Policy[] */
    Policy?: Array<Policy3>;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters5;
    /** ShoppingCriteria */
    ShoppingCriteria?: ShoppingCriteria3;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse5;
}
