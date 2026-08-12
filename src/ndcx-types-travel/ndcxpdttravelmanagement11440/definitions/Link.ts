import { AugPointAssocs } from "./AugPointAssocs";
import { Link1 } from "./Link1";

/**
 * Link
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Link {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs;
    /** Link[] */
    Link?: Array<Link1>;
}
