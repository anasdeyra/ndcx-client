import { TotalAmount5 } from "./TotalAmount5";
import { FareFiledIn4 } from "./FareFiledIn4";
import { Surcharges6 } from "./Surcharges6";
import { AwardPricing4 } from "./AwardPricing4";
import { CombinationPricing5 } from "./CombinationPricing5";
import { Taxes12 } from "./Taxes12";
import { TaxExemption9 } from "./TaxExemption9";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Price7 {
    /** TotalAmount */
    TotalAmount?: TotalAmount5;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn4;
    /** Surcharges */
    Surcharges?: Surcharges6;
    /** AwardPricing */
    AwardPricing?: AwardPricing4;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing5;
    /** Taxes */
    Taxes?: Taxes12;
    /** TaxExemption */
    TaxExemption?: TaxExemption9;
    /** xs:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xs:string|pattern */
    Alignment?: string;
}
