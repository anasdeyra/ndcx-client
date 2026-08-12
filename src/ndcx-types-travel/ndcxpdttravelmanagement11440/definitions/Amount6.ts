import { AmountApplication3 } from "./AmountApplication3";
import { ApplicableFeeRemarks9 } from "./ApplicableFeeRemarks9";

/**
 * Amount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Amount6 {
    /** xs:decimal */
    CurrencyAmountValue?: number;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    PercentageValue?: string;
    /** AmountApplication */
    AmountApplication?: AmountApplication3;
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks9;
}
