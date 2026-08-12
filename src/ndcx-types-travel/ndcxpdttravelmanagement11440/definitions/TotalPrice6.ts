import { Discount6 } from "./Discount6";
import { Fee18 } from "./Fee18";
import { TaxSummary5 } from "./TaxSummary5";
import { Surcharge19 } from "./Surcharge19";

/**
 * TotalPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface TotalPrice6 {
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
    Discount?: Discount6;
    /** Fee[] */
    Fee?: Array<Fee18>;
    /** TaxSummary[] */
    TaxSummary?: Array<TaxSummary5>;
    /** Surcharge[] */
    Surcharge?: Array<Surcharge19>;
}
