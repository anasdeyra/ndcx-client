import { PrefLevel } from "./PrefLevel";
import { Station } from "./Station";

/**
 * StationCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface StationCriteria {
    /** PrefLevel */
    PrefLevel?: PrefLevel;
    /** Station[] */
    Station?: Array<Station>;
}
