import { PrefLevel1 } from "./PrefLevel1";
import { Station3 } from "./Station3";

/**
 * StationCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface StationCriteria1 {
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
    /** Station[] */
    Station?: Array<Station3>;
}
