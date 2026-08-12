import { CoreRequest } from "./CoreRequest";
import { Metadata4 } from "./Metadata4";
import { OriginDest3 } from "./OriginDest3";
import { Paxs1 } from "./Paxs1";
import { Policy1 } from "./Policy1";
import { ResponseParameters3 } from "./ResponseParameters3";
import { ShoppingCriteria2 } from "./ShoppingCriteria2";
import { ShoppingResponse3 } from "./ShoppingResponse3";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Request7 {
    /** CoreRequest */
    CoreRequest?: CoreRequest;
    /** Metadata */
    Metadata?: Metadata4;
    /** OriginDest */
    OriginDest?: OriginDest3;
    /** Paxs */
    Paxs?: Paxs1;
    /** Policy[] */
    Policy?: Array<Policy1>;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters3;
    /** ShoppingCriteria */
    ShoppingCriteria?: ShoppingCriteria2;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse3;
}
