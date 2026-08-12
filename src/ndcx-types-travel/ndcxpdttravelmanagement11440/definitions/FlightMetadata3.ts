import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Meals3 } from "./Meals3";
import { OnTimePerformance3 } from "./OnTimePerformance3";
import { Remarks6 } from "./Remarks6";

/**
 * FlightMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FlightMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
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
    Meals?: Meals3;
    /** OnTimePerformance */
    OnTimePerformance?: OnTimePerformance3;
    /** Remarks */
    Remarks?: Remarks6;
}
