import { TotalAmount3 } from "./TotalAmount3";
import { FareFiledIn2 } from "./FareFiledIn2";
import { Surcharges4 } from "./Surcharges4";
import { AwardPricing2 } from "./AwardPricing2";
import { CombinationPricing3 } from "./CombinationPricing3";
import { Taxes8 } from "./Taxes8";
import { TaxExemption6 } from "./TaxExemption6";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Price5 {
    /** TotalAmount */
    TotalAmount?: TotalAmount3;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn2;
    /** Surcharges */
    Surcharges?: Surcharges4;
    /** AwardPricing */
    AwardPricing?: AwardPricing2;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing3;
    /** Taxes */
    Taxes?: Taxes8;
    /** TaxExemption */
    TaxExemption?: TaxExemption6;
    /** xs:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xs:string|pattern */
    Alignment?: string;
}
