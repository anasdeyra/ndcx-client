import { AmountApplication4 } from "./AmountApplication4";
import { ApplicableFeeRemarks11 } from "./ApplicableFeeRemarks11";

/**
 * Amount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Amount7 {
    /** xs:decimal */
    CurrencyAmountValue?: number;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    PercentageValue?: string;
    /** AmountApplication */
    AmountApplication?: AmountApplication4;
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks11;
}
