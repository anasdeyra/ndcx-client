import { TotalAmount4 } from "./TotalAmount4";
import { FareFiledIn3 } from "./FareFiledIn3";
import { Surcharges5 } from "./Surcharges5";
import { AwardPricing3 } from "./AwardPricing3";
import { CombinationPricing4 } from "./CombinationPricing4";
import { Taxes10 } from "./Taxes10";
import { TaxExemption8 } from "./TaxExemption8";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Price6 {
    /** TotalAmount */
    TotalAmount?: TotalAmount4;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn3;
    /** Surcharges */
    Surcharges?: Surcharges5;
    /** AwardPricing */
    AwardPricing?: AwardPricing3;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing4;
    /** Taxes */
    Taxes?: Taxes10;
    /** TaxExemption */
    TaxExemption?: TaxExemption8;
    /** xs:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xs:string|pattern */
    Alignment?: string;
}
