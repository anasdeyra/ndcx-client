import { Discount2 } from "./Discount2";
import { Fee6 } from "./Fee6";
import { TaxSummary2 } from "./TaxSummary2";
import { Surcharge6 } from "./Surcharge6";

/**
 * TotalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface TotalPrice1 {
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
    Discount?: Discount2;
    /** Fee[] */
    Fee?: Array<Fee6>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary2>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge6>;
}
