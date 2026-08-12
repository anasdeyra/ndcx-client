import { Discount1 } from "./Discount1";
import { Fee4 } from "./Fee4";
import { TaxSummary1 } from "./TaxSummary1";
import { Surcharge3 } from "./Surcharge3";

/**
 * ExpectedRefundAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface ExpectedRefundAmount {
    /** xs:decimal */
    TotalAmount?: number;
    /** xs:decimal */
    BaseAmount?: number;
    /** xs:decimal */
    EquivAmount?: number;
    /** xs:decimal */
    LoyaltyUnitAmount?: number;
    /** NameType|xs:token */
    LoyaltyUnitName?: string;
    /** Discount */
    Discount?: Discount1;
    /** Fee[] */
    Fee?: Array<Fee4>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary1>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge3>;
}
