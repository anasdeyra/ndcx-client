import { ClassDetails2 } from "./ClassDetails2";
import { SeatConfiguration1 } from "./SeatConfiguration1";
import { SleeperDescription } from "./SleeperDescription";

/**
 * railSeatPreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RailSeatPreferences1 {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    seatRequestFunction?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    smokingIndicator?: string;
    /** classDetails */
    classDetails?: ClassDetails2;
    /** seatConfiguration */
    seatConfiguration?: SeatConfiguration1;
    /** sleeperDescription */
    sleeperDescription?: SleeperDescription;
}
