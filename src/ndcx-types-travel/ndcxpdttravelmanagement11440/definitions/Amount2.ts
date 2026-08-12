import { AmountApplication1 } from "./AmountApplication1";
import { ApplicableFeeRemarks3 } from "./ApplicableFeeRemarks3";

/**
 * Amount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Amount2 {
    /** xs:decimal */
    CurrencyAmountValue?: number;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    PercentageValue?: string;
    /** AmountApplication */
    AmountApplication?: AmountApplication1;
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks3;
}
