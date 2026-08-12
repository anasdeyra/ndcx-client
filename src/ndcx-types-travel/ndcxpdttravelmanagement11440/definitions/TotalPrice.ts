import { Discount } from "./Discount";
import { Fee3 } from "./Fee3";
import { TaxSummary } from "./TaxSummary";
import { Surcharge2 } from "./Surcharge2";

/**
 * TotalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface TotalPrice {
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
    Discount?: Discount;
    /** Fee[] */
    Fee?: Array<Fee3>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge2>;
}
