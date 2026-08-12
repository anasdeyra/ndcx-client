import { Discount5 } from "./Discount5";
import { Fee13 } from "./Fee13";
import { TaxSummary4 } from "./TaxSummary4";
import { Surcharge14 } from "./Surcharge14";

/**
 * TotalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface TotalPrice5 {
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
    Discount?: Discount5;
    /** Fee[] */
    Fee?: Array<Fee13>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary4>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge14>;
}
