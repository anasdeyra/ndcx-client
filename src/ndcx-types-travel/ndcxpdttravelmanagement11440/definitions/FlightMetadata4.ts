import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Meals4 } from "./Meals4";
import { OnTimePerformance4 } from "./OnTimePerformance4";
import { Remarks7 } from "./Remarks7";

/**
 * FlightMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FlightMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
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
    Meals?: Meals4;
    /** OnTimePerformance */
    OnTimePerformance?: OnTimePerformance4;
    /** Remarks */
    Remarks?: Remarks7;
}
