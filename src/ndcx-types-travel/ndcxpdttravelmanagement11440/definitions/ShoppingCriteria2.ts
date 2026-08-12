import { CabinType6 } from "./CabinType6";
import { SeatCriteria2 } from "./SeatCriteria2";
import { ServiceCriteria2 } from "./ServiceCriteria2";

/**
 * ShoppingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ShoppingCriteria2 {
    /** CabinTypeCriteria */
    CabinTypeCriteria?: CabinType6;
    /** SeatCriteria */
    SeatCriteria?: SeatCriteria2;
    /** ServiceCriteria */
    ServiceCriteria?: ServiceCriteria2;
}
