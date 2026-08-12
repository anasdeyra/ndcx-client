import { Discount4 } from "./Discount4";
import { Fee10 } from "./Fee10";
import { TaxSummary3 } from "./TaxSummary3";
import { Surcharge11 } from "./Surcharge11";

/**
 * TotalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TotalPrice4 {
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
    Discount?: Discount4;
    /** Fee[] */
    Fee?: Array<Fee10>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary3>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge11>;
}
