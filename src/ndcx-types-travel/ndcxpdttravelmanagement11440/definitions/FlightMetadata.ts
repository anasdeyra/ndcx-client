import { AugmentationPoint } from "./AugmentationPoint";
import { Meals } from "./Meals";
import { OnTimePerformance } from "./OnTimePerformance";
import { Remarks } from "./Remarks";

/**
 * FlightMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FlightMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    ActionCode?: string;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    BindingKey?: string;
    /** IATA_CodeType|xsd:string|pattern */
    FlightStatus?: string;
    /** DayOfWeekMaskType|xsd:string|minLength,maxLength */
    Frequency?: string;
    /** IATA_CodeType|xsd:string|pattern */
    InstantPurchase?: string;
    /** Meals */
    Meals?: Meals;
    /** OnTimePerformance */
    OnTimePerformance?: OnTimePerformance;
    /** Remarks */
    Remarks?: Remarks;
}
