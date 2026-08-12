import { TotalAmount6 } from "./TotalAmount6";
import { FareFiledIn5 } from "./FareFiledIn5";
import { Surcharges7 } from "./Surcharges7";
import { AwardPricing5 } from "./AwardPricing5";
import { CombinationPricing6 } from "./CombinationPricing6";
import { Taxes14 } from "./Taxes14";
import { TaxExemption11 } from "./TaxExemption11";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Price8 {
    /** TotalAmount */
    TotalAmount?: TotalAmount6;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn5;
    /** Surcharges */
    Surcharges?: Surcharges7;
    /** AwardPricing */
    AwardPricing?: AwardPricing5;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing6;
    /** Taxes */
    Taxes?: Taxes14;
    /** TaxExemption */
    TaxExemption?: TaxExemption11;
    /** xs:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xs:string|pattern */
    Alignment?: string;
}
