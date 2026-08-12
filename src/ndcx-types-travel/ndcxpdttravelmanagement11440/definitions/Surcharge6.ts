import { Fee6 } from "./Fee6";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Surcharge6 {
    /** xs:decimal */
    TotalAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** Breakdown[] */
    Breakdown?: Array<Fee6>;
}
