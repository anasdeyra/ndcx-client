import { SecurityDetails } from "./SecurityDetails";

/**
 * accessLevel
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface AccessLevel {
    /** securityDetails[] */
    securityDetails?: Array<SecurityDetails>;
}
