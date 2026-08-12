import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Meals1 } from "./Meals1";
import { OnTimePerformance1 } from "./OnTimePerformance1";
import { Remarks4 } from "./Remarks4";

/**
 * FlightMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface FlightMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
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
    Meals?: Meals1;
    /** OnTimePerformance */
    OnTimePerformance?: OnTimePerformance1;
    /** Remarks */
    Remarks?: Remarks4;
}
