import { Fee13 } from "./Fee13";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Surcharge14 {
    /** xs:decimal */
    TotalAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** Breakdown[] */
    Breakdown?: Array<Fee13>;
}
