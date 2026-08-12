import { AmountApplication } from "./AmountApplication";
import { ApplicableFeeRemarks1 } from "./ApplicableFeeRemarks1";

/**
 * Amount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Amount {
    /** xsd:decimal */
    CurrencyAmountValue?: number;
    /** WholePercentageSimpleType|xsd:decimal|minInclusive,maxInclusive */
    PercentageValue?: string;
    /** AmountApplication */
    AmountApplication?: AmountApplication;
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks1;
}
