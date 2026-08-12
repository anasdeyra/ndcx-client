import { Ssr } from "./Ssr";
import { Ssrb } from "./Ssrb";

/**
 * serviceRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface ServiceRequest {
    /** ssr */
    ssr?: Ssr;
    /** ssrb[] */
    ssrb?: Array<Ssrb>;
}
