import { Fee10 } from "./Fee10";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Surcharge11 {
    /** xs:decimal */
    TotalAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** Breakdown[] */
    Breakdown?: Array<Fee10>;
}
