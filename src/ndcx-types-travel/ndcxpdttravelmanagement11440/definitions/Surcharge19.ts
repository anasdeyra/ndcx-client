import { Fee18 } from "./Fee18";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Surcharge19 {
    /** xs:decimal */
    TotalAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** Breakdown[] */
    Breakdown?: Array<Fee18>;
}
