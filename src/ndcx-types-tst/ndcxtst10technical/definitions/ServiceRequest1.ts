import { Ssr1 } from "./Ssr1";
import { Ssrb1 } from "./Ssrb1";

/**
 * serviceRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ServiceRequest1 {
    /** ssr */
    ssr?: Ssr1;
    /** ssrb[] */
    ssrb?: Array<Ssrb1>;
}
