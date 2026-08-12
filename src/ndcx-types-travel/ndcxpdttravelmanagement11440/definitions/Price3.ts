import { TotalAmount1 } from "./TotalAmount1";
import { FareFiledIn1 } from "./FareFiledIn1";
import { Surcharges2 } from "./Surcharges2";
import { AwardPricing1 } from "./AwardPricing1";
import { CombinationPricing2 } from "./CombinationPricing2";
import { Taxes6 } from "./Taxes6";
import { TaxExemption4 } from "./TaxExemption4";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Price3 {
    /** TotalAmount */
    TotalAmount?: TotalAmount1;
    /** xs:decimal */
    BaseAmount?: number;
    /** FareFiledIn */
    FareFiledIn?: FareFiledIn1;
    /** Surcharges */
    Surcharges?: Surcharges2;
    /** AwardPricing */
    AwardPricing?: AwardPricing1;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing2;
    /** Taxes */
    Taxes?: Taxes6;
    /** TaxExemption */
    TaxExemption?: TaxExemption4;
    /** xs:date */
    RequestedDate?: Date;
    /** IATA_CodeType|xs:string|pattern */
    Alignment?: string;
}
