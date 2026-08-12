import { PrefLevel3 } from "./PrefLevel3";
import { Station5 } from "./Station5";

/**
 * StationCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface StationCriteria2 {
    /** PrefLevel */
    PrefLevel?: PrefLevel3;
    /** Station[] */
    Station?: Array<Station5>;
}
