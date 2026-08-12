import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Meals2 } from "./Meals2";
import { OnTimePerformance2 } from "./OnTimePerformance2";
import { Remarks5 } from "./Remarks5";

/**
 * FlightMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FlightMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ActionCode?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    BindingKey?: string;
    /** IATA_CodeType|xs:string|pattern */
    FlightStatus?: string;
    /** DayOfWeekMaskType|xs:string|minLength,maxLength */
    Frequency?: string;
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** Meals */
    Meals?: Meals2;
    /** OnTimePerformance */
    OnTimePerformance?: OnTimePerformance2;
    /** Remarks */
    Remarks?: Remarks5;
}
