import { AmountApplication2 } from "./AmountApplication2";
import { ApplicableFeeRemarks7 } from "./ApplicableFeeRemarks7";

/**
 * Amount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Amount5 {
    /** xs:decimal */
    CurrencyAmountValue?: number;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    PercentageValue?: string;
    /** AmountApplication */
    AmountApplication?: AmountApplication2;
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks7;
}
