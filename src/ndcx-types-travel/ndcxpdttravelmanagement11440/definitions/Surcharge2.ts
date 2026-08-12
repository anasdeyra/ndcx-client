import { Fee3 } from "./Fee3";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Surcharge2 {
    /** xs:decimal */
    TotalAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** Breakdown[] */
    Breakdown?: Array<Fee3>;
}
