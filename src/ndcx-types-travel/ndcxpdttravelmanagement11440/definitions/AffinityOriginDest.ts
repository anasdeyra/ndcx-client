import { AffinityArrivalRequest } from "./AffinityArrivalRequest";
import { AffinityDepRequest } from "./AffinityDepRequest";

/**
 * AffinityOriginDest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface AffinityOriginDest {
    /** ID_Type|xs:token */
    ConnectionCriteriaRefID?: string;
    /** AffinityArrivalRequest */
    AffinityArrivalRequest?: AffinityArrivalRequest;
    /** AffinityDepRequest */
    AffinityDepRequest?: AffinityDepRequest;
}
