import { TaxSummary3 } from "./TaxSummary3";

/**
 * OriginalOrderItemDifferential
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OriginalOrderItemDifferential {
    /** xs:decimal */
    Amount?: number;
    /** TaxSummary */
    TaxSummary?: TaxSummary3;
}
