import { AugPointAssocs1 } from "./AugPointAssocs1";
import { Link3 } from "./Link3";

/**
 * Link
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Link2 {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs1;
    /** Link[] */
    Link?: Array<Link3>;
}
