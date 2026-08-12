import { TotalAmount } from "./TotalAmount";
import { FareFiledIn } from "./FareFiledIn";
import { Surcharges } from "./Surcharges";
import { AwardPricing } from "./AwardPricing";
import { CombinationPricing } from "./CombinationPricing";
import { Taxes1 } from "./Taxes1";
import { TaxExemption } from "./TaxExemption";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Price {
    /** TotalAmount */
    TotalAmount?: TotalAmount;
    /** xsd:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn;
    /** Surcharges */
    Surcharges?: Surcharges;
    /** AwardPricing */
    AwardPricing?: AwardPricing;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing;
    /** Taxes */
    Taxes?: Taxes1;
    /** TaxExemption */
    TaxExemption?: TaxExemption;
    /** xsd:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xsd:string|pattern */
    Alignment?: string;
}
